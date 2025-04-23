"use client"

import { useState, useEffect, useRef } from "react"
import Image from "next/image"
import "./chatbot.css"
import { getOpenAIResponse } from "@/lib/openai-service"

// Initialize TF-IDF with syllabi
class TfIdf {
  constructor() {
    this.documents = []
  }

  addDocument(doc) {
    this.documents.push(doc)
  }

  tfIdfForTerm(term, docIndex) {
    // Simple TF-IDF calculation
    const doc = this.documents[docIndex]
    const termFreq = doc.split(term).length - 1
    let docFreq = 0

    for (const document of this.documents) {
      if (document.includes(term)) docFreq++
    }

    return termFreq * Math.log(this.documents.length / (docFreq || 1))
  }
}

// Simple tokenizer for browser compatibility
const tokenizer = {
  tokenize: (text) =>
    text
      .toLowerCase()
      .split(/\W+/)
      .filter((token) => token.length > 0),
}

// Simple stemmer for browser compatibility
const stemmer = {
  stem: (word) => {
    // Very basic stemming - just handles some common endings
    if (word.length < 4) return word
    if (word.endsWith("ing")) return word.slice(0, -3)
    if (word.endsWith("ed")) return word.slice(0, -2)
    if (word.endsWith("s")) return word.slice(0, -1)
    return word
  },
}

export default function NNRGChatbot() {
  const [isChatOpen, setIsChatOpen] = useState(false)
  const [showChatBubble, setShowChatBubble] = useState(true)
  const [messages, setMessages] = useState([
    {
      type: "bot",
      text: "👋 Hi! I'm your NNRG Virtual Assistant. I'm here to help with information about our college, programs, facilities, and more. How can I help you today?",
    },
  ])
  const [inputValue, setInputValue] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [isThinking, setIsThinking] = useState(false)
  const [conversationContext, setConversationContext] = useState([]) // Store conversation history for context
  const [userStyle, setUserStyle] = useState("formal") // Track user's communication style
  const chatBodyRef = useRef(null)
  const chatWidgetRef = useRef(null)
  const tfidf = useRef(new TfIdf())

  // Scroll to bottom of chat when messages change
  useEffect(() => {
    if (chatBodyRef.current) {
      chatBodyRef.current.scrollTop = chatBodyRef.current.scrollHeight
    }
  }, [messages])

  // Add animation class when chat is opened
  useEffect(() => {
    if (chatWidgetRef.current) {
      if (isChatOpen) {
        chatWidgetRef.current.classList.add("chat-open")
      } else {
        chatWidgetRef.current.classList.remove("chat-open")
      }
    }
  }, [isChatOpen])

  // Hide chatbot bubble after 5 seconds
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowChatBubble(false)
    }, 5000)

    return () => clearTimeout(timer)
  }, [])

  // Knowledge base for rule-based responses
  const knowledgeBase = {
    general: {
      contact:
        "📞 You can contact NNRG at:\n\nPhone: +91-8414-252644, 252645, 252646\nEmail: info@nnrg.edu.in\nAddress: Chowdariguda, Ghatkesar, Hyderabad",
      location: "📍 NNRG is located in Chowdariguda, Ghatkesar, Hyderabad, Telangana, India.",
      date: () =>
        `📅 Today's date is ${new Date().toLocaleDateString("en-US", { weekday: "long", year: "numeric", month: "long", day: "numeric" })}`,
      time: () =>
        `🕒 The current time is ${new Date().toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" })}`,
    },
    about: {
      nnrg: "NNRG (Nalla Narasimha Reddy Education Society's Group of Institutions) is a premier educational institution established in 2009. We offer various undergraduate and postgraduate programs in engineering, management, and computer applications. Our campus is equipped with state-of-the-art facilities to provide quality education.",
      dean: "👨‍🏫 Dr. Janardhan Reddy is the Dean of NNRG. He oversees academic affairs and curriculum development. You can reach him at dean@nnrg.edu.in for academic-related inquiries.",
      director:
        "Dr. C.V. Krishna Reddy is the current Director of NNRG. He has extensive experience in educational administration and is committed to maintaining high academic standards. For more information, please visit https://nnrg.edu.in/about-us/director/",
      principal:
        "Dr. G. Janardhana Raju is the Principal of NNRG. He oversees the academic and administrative functions of the college and is dedicated to providing quality education to students.",
      chairman:
        "Mr. Nalla Narasimha Reddy is the Chairman of NNRG. Under his visionary leadership, NNRG has grown into one of the premier educational institutions in the region. For more information about our chairman and management team, please visit https://nnrg.edu.in/about-us/management/",
      vision:
        "To emerge as a premier technical institution striving for excellence in education, research and technological services contributing to the advancement of society.",
      mission:
        "Our mission is to:\n\n- Provide quality education through innovative teaching-learning processes\n- Foster research and development through industry collaboration\n- Develop entrepreneurial skills among students\n- Promote ethical values and leadership qualities",
      departments:
        "NNRG has 7 academic departments:\n\n1. Computer Science Engineering (CSE)\n2. Electronics & Communication Engineering (ECE)\n3. Electrical & Electronics Engineering (EEE)\n4. Mechanical Engineering (MECH)\n5. Civil Engineering (CIVIL)\n6. School of Management Sciences(MBA)\n7. School of Pharmacy",
    },
    academics: {
      "ug programs":
        "🎓 NNRG offers various undergraduate programs including:\n\n- B.Tech in Computer Science Engineering\n- B.Tech in Electronics & Communication\n- B.Tech in Mechanical Engineering\n- B.Tech in Civil Engineering\n- B.Tech in AI & ML\n- B.Tech in Data Science",
      "pg programs":
        "🎓 Our postgraduate programs include:\n\n- M.Tech in CSE\n- M.Tech in ECE\n- M.Tech in AI & ML\n- MBA\n- Pharma",
      "fee structure":
        "💰 The fee structure for 2024-25:\n\nB.Tech Programs:\n- CSE: ₹1,20,000/year\n- ECE: ₹1,15,000/year\n- Mechanical: ₹1,10,000/year\n\nPG Programs:\n- M.Tech: ₹85,000/year\n- MBA: ₹80,000/year",
    },
    facilities: {
      campus:
        "🏫 NNRG campus features:\n\n- Modern laboratories\n- Digital library\n- Sports complex\n- Wi-Fi enabled campus\n- Cafeteria\n- Transport facilities\n- Hostel accommodation\n- Medical facilities",
      transport:
        "🚌 College buses operate from various points in Hyderabad. Check route details at https://nnrg.edu.in/facilities/transport/",
      placements:
        "💼 Our placement cell ensures excellent career opportunities. Recent recruiters include major IT companies and core engineering firms. Visit https://nnrg.edu.in/placements/ for details.",
      sports:
        "🏆 NNRG offers excellent sports facilities including:\n\n- Indoor sports arena\n- Cricket ground\n- Basketball court\n- Volleyball court\n- Table tennis\n- Badminton courts\n- Gym with modern equipment\n\nWe regularly organize inter-college tournaments and encourage students to participate in state and national level competitions.",
      cafeteria:
        "🍽️ Our cafeteria provides:\n\n- Freshly prepared meals\n- Variety of snacks and beverages\n- Hygienic food preparation\n- Comfortable seating area\n- Special menu on festivals\n- Affordable prices\n\nThe cafeteria is open from 8:00 AM to 4:00 PM on all working days.",
      library:
        "📚 NNRG Library features:\n\n- Over 50,000 books\n- Digital resources and e-journals\n- Spacious reading halls\n- Online catalog system\n- Subscription to IEEE, Springer, and other journals\n- Extended hours during exams\n- Photocopying facilities\n\nLibrary hours: 9:00 AM to 4:00 PM (Monday-Saturday)",
      labs: "🔬 Our laboratories are equipped with state-of-the-art equipment and software:\n\n- Computer Labs with latest hardware and software\n- Electronics Labs with advanced testing equipment\n- Mechanical Workshops with modern machinery\n- Civil Engineering Labs with testing facilities\n- Chemistry and Physics Labs\n\nAll labs are maintained by experienced staff and updated regularly to keep pace with industry standards.",
      "anti-ragging":
        "🛡️ NNRG has a strict Anti-Ragging Policy in accordance with UGC regulations. Our Anti-Ragging Committee ensures a ragging-free campus environment. Any form of ragging is strictly prohibited and punishable. Students can report incidents to the committee members or through our dedicated helpline: +91-8414-252644 (ext. 123). We conduct regular awareness programs and have installed CCTV cameras across the campus for monitoring.",
      "medical facilities":
        "🏥 NNRG provides comprehensive medical facilities for students and staff:\n\n- On-campus medical center with qualified doctors\n- First-aid facilities in all buildings\n- Ambulance service for emergencies\n- Regular health check-up camps\n- Tie-ups with nearby hospitals for specialized care\n- Mental health counseling services\n\nThe medical center is open from 9:00 AM to 5:00 PM on all working days.",
      "hostel accommodation":
        "🏠 NNRG offers separate hostel facilities for boys and girls:\n\n- Well-furnished rooms (single, double, and triple sharing options)\n- 24/7 security with biometric access\n- Wi-Fi connectivity\n- Clean drinking water and hygienic food\n- Recreation rooms with TV and indoor games\n- Laundry services\n- Regular housekeeping\n\nFor hostel admission and fee details, contact the hostel warden at hostel@nnrg.edu.in.",
      "wi-fi campus":
        "📶 NNRG campus is fully Wi-Fi enabled with high-speed internet connectivity. Students and faculty can access the internet for academic and research purposes. The network is secured with proper authentication mechanisms and is monitored to ensure appropriate usage.",
    },
    events: {
      upcoming: "🎉 Stay tuned for upcoming events! Check our website for the latest updates.",
    },
    admissions: {
      procedure:
        "📝 The admission procedure for B.Tech programs is based on state-level entrance exams. For more details, visit https://nnrg.edu.in/admissions/",
      eligibility:
        "To be eligible for B.Tech programs, students must have completed 10+2 with Mathematics, Physics, and Chemistry. For more specific eligibility criteria, please visit our website.",
    },
    college: {
      "is nnrg good":
        "NNRG is recognized as one of the top engineering colleges in Hyderabad. We have excellent faculty, state-of-the-art infrastructure, and strong industry connections. Our placement record is impressive with students being placed in leading companies. We also focus on holistic development through various extracurricular activities.",
      "about nnrg":
        "NNRG is a premier educational institution established in 2009, offering various undergraduate and postgraduate programs in engineering, management, and computer applications. We are approved by AICTE and affiliated to JNTUH. Our campus spans over 25 acres with modern facilities including well-equipped laboratories, digital library, sports complex, and more.",
      "how is nnrg":
        "NNRG is known for its quality education, experienced faculty, and excellent infrastructure. We have a strong focus on both academic excellence and practical learning. Our placement record is impressive, with students being placed in leading companies across various sectors. We also encourage research and innovation through various initiatives.",
      "where is nnrg":
        "NNRG is located in Chowdariguda, Ghatkesar, Hyderabad, Telangana, India. The campus is approximately 25 km from the city center and is well-connected by public transport.",
      "nnrg ranking":
        "NNRG is consistently ranked among the top engineering colleges in Telangana. We have received various accolades for our academic excellence, infrastructure, and placement records. Our commitment to quality education has earned us recognition from various educational bodies.",
    },
    departments: {
      cse: "The Department of Computer Science Engineering (CSE) at NNRG is headed by Dr. K. Rameshwaraiah. The department offers B.Tech in CSE, AI & ML, and Data Science. The department has state-of-the-art labs and experienced faculty members who are dedicated to providing quality education to students.",
      ece: "The Department of Electronics & Communication Engineering (ECE) at NNRG is headed by Dr. S. Ravi Chand. The department offers B.Tech and M.Tech programs in ECE. The department has well-equipped laboratories for practical training and research.",
      eee: "The Department of Electrical & Electronics Engineering (EEE) at NNRG is headed by DR. P. Ramesh. The department offers B.Tech in EEE with a focus on power systems, control systems, and electrical machines.",
      mech: "The Department of Mechanical Engineering at NNRG is headed by DR. G. Janardhana Raju. The department offers B.Tech in Mechanical Engineering with specializations in thermal engineering, design engineering, and manufacturing engineering.",
      civil:
        "The Department of Civil Engineering at NNRG is headed by Y Srinivas. The department offers B.Tech in Civil Engineering with a focus on structural engineering, transportation engineering, and environmental engineering.",
      mba: "The Department of Master of Business Administration at NNRG is headed by Dr.T.Ravindra Reddy. The department offers MBA program with specializations in finance, marketing, human resources, and operations management.",
      Pharma:
        "The Department of Pharmacy at NNRG is headed by Prof. Krishna Mohan Chinnala. The department offers high quality education and training in interdisciplinary aspects of Pharmaceutical Sciences.",
    },
    hod: {
      cse: "Dr. K. Rameshwaraiah is the Head of Department (HOD) for Computer Science Engineering at NNRG. He has over 15 years of experience in teaching and research in the field of computer science.",
      ece: "Dr. S. Ravi Chand is the Head of Department (HOD) for Electronics & Communication Engineering at NNRG. He has extensive experience in the field of communication systems and signal processing.",
      eee: "DR. P. Ramesh is the Head of Department (HOD) for Electrical & Electronics Engineering at NNRG. He specializes in power systems and electrical machines.",
      mech: "DR. G. Janardhana Raju is the Head of Department (HOD) for Mechanical Engineering at NNRG. He has expertise in thermal engineering and fluid mechanics.",
      civil:
        "Y Srinivas is the Head of Department (HOD) for Civil Engineering at NNRG. He specializes in structural engineering and construction management.",
      mba: "Dr.T.Ravindra Reddy is the Head of Department (HOD) for Master of Business Administration at NNRG. He has expertise in finance and strategic management.",
      Pharma:
        "Prof. Krishna Mohan Chinnala is the Head of the Department(HOD) for Pharmacy at NNRG. He has expertise in Pharmacology and Toxicology.",
    },
    labs: {
      "operating systems lab":
        "Operating Systems Lab at NNRG is equipped with modern computers and software for practical implementation of OS concepts. Students perform experiments on process scheduling, memory management, file systems, and more.",
      "dbms lab":
        "Database Management Systems Lab at NNRG has advanced database servers and tools for students to practice SQL, PL/SQL, database design, and implementation of database applications.",
      "data structures lab":
        "Data Structures Lab at NNRG provides facilities for implementing various data structures like arrays, linked lists, stacks, queues, trees, and graphs using programming languages like C and Java.",
      "web technologies lab":
        "Web Technologies Lab at NNRG is equipped with web servers and development tools for students to learn HTML, CSS, JavaScript, PHP, and other web technologies.",
      "computer networks lab":
        "Computer Networks Lab at NNRG has networking equipment like routers, switches, and network simulation software for practical implementation of networking concepts.",
      "machine learning lab":
        "Machine Learning Lab at NNRG provides high-performance computers with ML libraries and tools for students to implement various machine learning algorithms and models.",
      "compiler design lab":
        "Compiler Design Lab at NNRG is equipped with tools like LEX, YACC, and other compiler construction tools for students to learn the practical aspects of compiler design.",
      "cryptography lab":
        "Cryptography and Network Security Lab at NNRG provides facilities for implementing various cryptographic algorithms, security protocols, and network security mechanisms.",
    },
  }

  knowledgeBase.labs["cloud computing"] = `Cloud Computing Syllabus:

Unit 1: Introduction to Cloud
- Cloud Computing Concepts and Principles
- Service Models (IaaS, PaaS, SaaS)
- Deployment Models (Public, Private, Hybrid, Community)
- Cloud Architecture and Infrastructure
- Virtualization Technologies

Unit 2: Cloud Platforms and Services
- Amazon Web Services (AWS)
- Microsoft Azure
- Google Cloud Platform
- IBM Cloud
- Cloud Service Management

Unit 3: Cloud Security and Governance
- Security Challenges in Cloud
- Identity and Access Management
- Data Protection in Cloud
- Compliance and Governance
- Risk Management

Unit 4: Cloud Application Design
- Cloud-Native Applications
- Microservices Architecture
- Containers and Kubernetes
- Serverless Computing
- DevOps in Cloud

Unit 5: Advanced Topics
- Multi-Cloud Strategies
- Edge Computing
- Cloud Performance Optimization
- Big Data in Cloud
- Case Studies and Industry Applications`

  knowledgeBase.labs["operating systems"] = `Operating Systems Syllabus (CSE-403PC):

Unit 1: Introduction
- OS Functions and Characteristics
- OS Structure and Operations
- System Calls
- System Programs

Unit 2: Process Management
- Process Concepts and Scheduling
- Operations on Processes
- Interprocess Communication
- CPU Scheduling Algorithms
- Process Synchronization

Unit 3: Memory Management
- Memory Allocation Strategies
- Virtual Memory
- Page Replacement Algorithms
- Segmentation

Unit 4: File Systems
- File Concepts and Access Methods
- Directory Structure
- File System Implementation
- Disk Structure and Management

Unit 5: I/O Systems & Protection
- I/O Hardware and Software
- Disk Scheduling
- Protection Mechanisms
- Security Problems and Solutions`

  knowledgeBase.labs["data structures"] = `Data Structures Syllabus (CSE-302PC):

Unit 1: Introduction to Data Structures
- Abstract Data Types
- Time and Space Analysis
- Asymptotic Notation
- Performance Analysis

Unit 2: Linear Data Structures
- Arrays and their Applications
- Linked Lists (Singly, Doubly, Circular)
- Stacks and Applications
- Queues and Applications

Unit 3: Trees
- Binary Trees
- Binary Search Trees
- Tree Traversals
- AVL Trees
- B-Trees and B+ Trees

Unit 4: Graphs
- Graph Representations
- Graph Traversals (BFS, DFS)
- Shortest Path Algorithms
- Minimum Spanning Trees

Unit 5: Searching and Sorting
- Linear and Binary Search
- Hashing Techniques
- Sorting Algorithms
- External Sorting`

  knowledgeBase.labs["dbms"] = `Database Management Systems Syllabus (CSE-305PC):

Unit 1: Introduction to DBMS
- Database System Concepts
- Data Models
- Database Languages
- Database Architecture

Unit 2: Relational Model
- Relational Algebra
- SQL Fundamentals
- Integrity Constraints
- Views and Indexes

Unit 3: Database Design
- Entity-Relationship Model
- Normalization
- Functional Dependencies
- Schema Refinement

Unit 4: Transaction Management
- ACID Properties
- Concurrency Control
- Recovery Techniques
- Serializability

Unit 5: Advanced Topics
- Distributed Databases
- Object-Oriented Databases
- Data Warehousing
- Big Data and NoSQL`

  knowledgeBase.labs["m1"] = `Mathematics-I Syllabus (21MA101BS):

Unit 1: Matrices
- Rank of a matrix
- Elementary transformations
- Eigenvalues and eigenvectors
- Cayley-Hamilton theorem
- Diagonalization

Unit 2: Differential Calculus
- Taylor's and Maclaurin's series
- Maxima and minima of functions of two variables
- Lagrange method of multipliers
- Jacobians

Unit 3: Mean Value Theorems
- Rolle's theorem
- Lagrange's mean value theorem
- Cauchy's mean value theorem
- Taylor's and Maclaurin's theorems

Unit 4: Multivariable Calculus
- Double integrals
- Change of order of integration
- Triple integrals
- Change of variables

Unit 5: Vector Calculus
- Vector differentiation
- Gradient, divergence, and curl
- Vector integration
- Line, surface, and volume integrals
- Theorems of Green, Gauss, and Stokes`

  knowledgeBase.labs["m2"] = `Mathematics-II Syllabus (21MA201BS):

Unit 1: First Order Differential Equations
- Exact, linear and Bernoulli equations
- Applications of first order differential equations
- Orthogonal trajectories

Unit 2: Higher Order Linear Differential Equations
- Homogeneous and non-homogeneous linear differential equations
- Method of variation of parameters
- Cauchy's and Legendre's linear equations

Unit 3: Laplace Transforms
- Laplace transforms of standard functions
- Inverse Laplace transforms
- Transforms of derivatives and integrals
- Convolution theorem

Unit 4: Fourier Series
- Fourier series of periodic functions
- Even and odd functions
- Half-range Fourier series
- Parseval's identity

Unit 5: Partial Differential Equations
- Formation of partial differential equations
- Solutions of first order linear and non-linear PDEs
- Method of separation of variables
- Applications to wave, heat and Laplace equations`

  knowledgeBase.labs["chemistry"] = `Chemistry Syllabus (21CH102BS):

Unit 1: Atomic and Molecular Structure
- Schrodinger wave equation
- Molecular orbital theory
- Hybrid orbitals
- Applications of VSEPR theory

Unit 2: Spectroscopic Techniques and Applications
- Principles of spectroscopy
- IR, UV-Vis, NMR, and Mass spectroscopy
- Applications in structure determination

Unit 3: Intermolecular Forces and Potential Energy Surfaces
- Van der Waals forces
- Hydrogen bonding
- Potential energy surfaces
- Dipole moment and polarizability

Unit 4: Water and its Treatment
- Hardness of water
- Water treatment methods
- Desalination
- Purification techniques

Unit 5: Stereochemistry and Organic Reactions
- Representation of 3D structures
- Conformational analysis
- Reaction mechanisms
- Synthetic applications`

  knowledgeBase.labs["formal languages"] = `Formal Languages and Automata Theory Syllabus (21CS501PC):

Unit 1: Introduction to Finite Automata
- Deterministic Finite Automata (DFA)
- Non-deterministic Finite Automata (NFA)
- Equivalence of DFA and NFA
- Finite Automata with Epsilon-transitions

Unit 2: Regular Languages
- Regular expressions
- Regular grammars
- Properties of regular languages
- Pumping lemma for regular languages

Unit 3: Context-Free Languages
- Context-free grammars
- Derivation trees
- Ambiguity in grammars
- Pushdown automata

Unit 4: Properties of Context-Free Languages
- Normal forms (Chomsky and Greibach)
- Pumping lemma for context-free languages
- Closure properties
- Decision algorithms

Unit 5: Turing Machines and Undecidability
- Turing machine model
- Variants of Turing machines
- Undecidable problems
- Halting problem
- Post correspondence problem`

  knowledgeBase.labs["web technologies"] = `Web Technologies Syllabus (CSE-504PC):

Unit 1: HTML and CSS
- HTML5 Elements and Attributes
- CSS3 Selectors and Properties
- Responsive Web Design
- Bootstrap Framework

Unit 2: JavaScript
- JavaScript Fundamentals
- DOM Manipulation
- Event Handling
- AJAX and JSON

Unit 3: PHP
- PHP Syntax and Variables
- Control Structures
- Form Handling
- Database Connectivity

Unit 4: XML and Servlets
- XML Structure and Validation
- DTD and XML Schema
- Servlet Lifecycle
- Request and Response Handling

Unit 5: JSP and Frameworks
- JSP Scripting Elements
- Custom Tags
- MVC Architecture
- Introduction to Angular/React`

  knowledgeBase.labs["computer networks"] = `Computer Networks Syllabus (CSE-503PC):

Unit 1: Network Fundamentals
- Network Types and Topologies
- OSI and TCP/IP Models
- Network Devices
- Transmission Media

Unit 2: Data Link Layer
- Error Detection and Correction
- Flow Control
- Multiple Access Protocols
- Ethernet and IEEE 802.11

Unit 3: Network Layer
- IP Addressing and Subnetting
- Routing Algorithms
- IPv4 and IPv6
- ICMP and ARP

Unit 4: Transport Layer
- TCP and UDP
- Flow Control and Congestion Control
- Connection Management
- Socket Programming

Unit 5: Application Layer
- DNS, HTTP, FTP
- Email Protocols
- Network Security
- Quality of Service`

  knowledgeBase.labs["artificial intelligence"] = `Artificial Intelligence Syllabus (CSE-PE-I):

Unit 1: Introduction to AI
- Intelligent Agents
- Problem Solving
- Search Strategies
- Heuristic Functions

Unit 2: Knowledge Representation
- Propositional Logic
- First-Order Logic
- Semantic Networks
- Frames and Scripts

Unit 3: Reasoning
- Forward and Backward Chaining
- Resolution
- Nonmonotonic Reasoning
- Probabilistic Reasoning

Unit 4: Machine Learning in AI
- Supervised Learning
- Unsupervised Learning
- Reinforcement Learning
- Neural Networks

Unit 5: Applications
- Natural Language Processing
- Computer Vision
- Robotics
- Expert Systems`

  knowledgeBase.labs["operating systems lab"] = `Operating Systems Lab Syllabus:

1. Simulation of CPU scheduling algorithms:
   - First-Come-First-Served
   - Shortest Job First
   - Priority Scheduling
   - Round Robin

2. Implementation of process synchronization problems:
   - Producer-Consumer problem
   - Reader-Writer problem
   - Dining Philosophers problem

3. Implementation of memory management algorithms:
   - First-Fit, Best-Fit, Worst-Fit
   - Paging techniques
   - Page replacement algorithms (FIFO, LRU, Optimal)

4. Implementation of file allocation strategies:
   - Sequential
   - Indexed
   - Linked

5. Implementation of disk scheduling algorithms:
   - FCFS, SSTF, SCAN, C-SCAN

6. Shell programming exercises:
   - Basic shell commands
   - Shell scripts with decision making
   - Shell scripts with looping statements`

  knowledgeBase.labs["dbms lab"] = `DBMS Lab Syllabus:

1. Database Creation and Manipulation:
   - Creating database schemas
   - Defining tables with constraints
   - Inserting, updating, and deleting data

2. SQL Queries:
   - Simple and complex SELECT statements
   - Joins (Inner, Outer, Cross)
   - Subqueries and correlated subqueries
   - Aggregate functions and GROUP BY

3. PL/SQL Programming:
   - Stored procedures
   - Functions
   - Triggers
   - Cursors

4. Database Design:
   - ER diagrams
   - Normalization
   - Schema refinement

5. Transaction Management:
   - ACID properties demonstration
   - Concurrency control
   - Recovery mechanisms

6. Advanced Database Concepts:
   - Indexing and performance tuning
   - Views and security
   - Database connectivity with programming languages`

  knowledgeBase.labs["data structures lab"] = `Data Structures Lab Syllabus:

1. Implementation of Linear Data Structures:
   - Arrays and operations
   - Linked Lists (Singly, Doubly, Circular)
   - Stacks and applications
   - Queues and applications

2. Implementation of Tree Data Structures:
   - Binary Trees
   - Binary Search Trees
   - AVL Trees
   - Tree traversals (Inorder, Preorder, Postorder)

3. Implementation of Graph Algorithms:
   - Graph representations (Adjacency Matrix, Adjacency List)
   - Graph traversals (BFS, DFS)
   - Shortest path algorithms (Dijkstra's, Bellman-Ford)
   - Minimum Spanning Tree (Prim's, Kruskal's)

4. Implementation of Searching Techniques:
   - Linear Search
   - Binary Search
   - Hashing techniques

5. Implementation of Sorting Algorithms:
   - Bubble Sort, Selection Sort, Insertion Sort
   - Quick Sort, Merge Sort, Heap Sort
   - Radix Sort, Counting Sort

6. Implementation of Advanced Data Structures:
   - Priority Queues
   - Heaps
   - Tries
   - B-Trees`

  // Personality responses for general queries with style variations
  const personalityResponses = {
    greetings: {
      formal: {
        hi: "👋 Hello! I'm your friendly NNRG Assistant. How can I help you today?",
        hello: "👋 Hi there! I'm here to assist you. What can I do for you?",
        hey: "👋 Hey! Great to see you. How can I be of help?",
        "good morning": "🌅 Good morning! Hope you're having a great day. How can I assist you?",
        "good afternoon": "🌞 Good afternoon! How may I help you today?",
        "good evening": "🌆 Good evening! How can I be of assistance?",
        bye: "👋 Goodbye! Have a wonderful day ahead! Feel free to return if you have any questions.",
        goodbye: "👋 Goodbye! It was a pleasure assisting you. See you next time!",
        "see you": "👋 See you soon! Don't hesitate to come back if you need any information.",
        "talk to you later": "👋 Looking forward to helping you again. Have a great day!",
      },
      casual: {
        hi: "👋 Hi there! What's up? How can I help you out?",
        hello: "👋 Hey! What can I do for you today?",
        hey: "👋 Hey! What's going on? Need some info?",
        "good morning": "🌅 Morning! Ready for a great day? What do you need help with?",
        "good afternoon": "🌞 Afternoon! What can I help you with?",
        "good evening": "🌆 Evening! What's on your mind?",
        bye: "👋 Later! Come back anytime you need something!",
        goodbye: "👋 Catch you later! Have a good one!",
        "see you": "👋 See ya! Drop by anytime you need help!",
        "talk to you later": "👋 Sure thing! I'll be here when you need me!",
      },
      bro: {
        hi: "👋 Yo bro! What's up? How can I help you out?",
        hello: "👋 Hey bro! What can I do for you today?",
        hey: "👋 Sup bro! What's going on? Need some info?",
        "good morning": "🌅 Morning bro! Ready for a great day? What do you need help with?",
        "good afternoon": "🌞 Afternoon bro! What can I help you with?",
        "good evening": "🌆 Evening bro! What's on your mind?",
        bye: "👋 Later bro! Come back whenever you need anything!",
        goodbye: "👋 Peace out bro! Have a good one!",
        "see you": "👋 Catch you on the flip side, bro!",
        "talk to you later": "👋 For sure, bro! I'll be right here when you need me!",
      },
    },
    personality: {
      formal: {
        "how are you":
          "I'm doing great, thank you for asking! I'm always excited to help students and visitors learn more about NNRG. How can I assist you today?",
        "who are you":
          "I'm the NNRG Virtual Assistant, your friendly guide to everything about our institution. I was developed by CSE B 4th year students to help you with information about programs, admissions, campus life, and more!",
        "what can you do":
          "I can help you with various things like:\n\n- Information about our programs\n- Admission details\n- Fee structure\n- Campus facilities\n- And much more!\n\nWhat would you like to know?",
        "thank you": "You're welcome! 😊 Let me know if there's anything else you need help with!",
        thanks: "Happy to help! 😊 Don't hesitate to ask if you have more questions!",
        "who developed you":
          "I was developed by the CSE B 4th year students as their project. They created me to help students and visitors get information about NNRG easily.",
        "who created you":
          "I'm a creation of CSE B 4th year students. They developed me as part of their project to provide information about NNRG in an interactive way.",
        "your name":
          "I'm the NNRG Virtual Assistant. I don't have a personal name, but you can think of me as your friendly guide to all things NNRG!",
      },
      casual: {
        "how are you": "Doing great! Always happy to chat about NNRG. What's on your mind?",
        "who are you":
          "I'm your NNRG chatbot buddy! I was made by CSE B 4th year students to help with anything about the college - courses, campus life, you name it!",
        "what can you do":
          "I can hook you up with info on:\n\n- Programs we offer\n\n- How to apply\n- Fees and costs\n- Campus stuff\n- Lots more!\n\nWhat do you want to know?",
        "thank you": "No problem! 😊 Hit me up if you need anything else!",
        thanks: "Anytime! 😊 Just ask if you need more info!",
        "who developed you":
          "I was created by the CSE B 4th year students. They built me to help people learn about NNRG in a fun way!",
        "who created you": "The awesome CSE B 4th year students made me as their project. Cool, right?",
        "your name":
          "Just call me your NNRG assistant! I'm here to make finding info about the college super easy for you.",
      },
      bro: {
        "how are you": "All good bro! Ready to help you with NNRG stuff. What's up?",
        "who are you":
          "I'm your NNRG chatbot bro! Made by CSE B 4th year students to help with anything about the college - courses, campus life, whatever you need!",
        "what can you do":
          "Bro, I got you covered with:\n\n- Programs we offer\n- How to apply\n- Fees and costs\n- Campus stuff\n- Lots more!\n\nWhat do you wanna know?",
        "thank you": "No worries bro! 😊 I'm here if you need anything else!",
        thanks: "Anytime bro! 😊 Just ask if you need more info!",
        "who developed you":
          "The CSE B 4th year students created me, bro! They built me to make college info easy to get.",
        "who created you": "Some cool CSE B 4th year students made me as their project, bro!",
        "your name": "No special name bro, just your NNRG assistant! Here to help you navigate college stuff!",
      },
    },
  }

  // Subject abbreviations and common misspellings dictionary
  const subjectAbbreviations = {
    os: "operating systems",
    dbms: "dbms",
    cn: "computer networks",
    dsa: "data structures",
    ds: "data structures",
    algo: "algorithms",
    ml: "machine learning",
    ai: "artificial intelligence",
    se: "software engineering",
    wt: "web technologies",
    cd: "compiler design",
    cns: "cryptography",
    crypto: "cryptography",
    m1: "m1",
    m2: "m2",
    maths1: "m1",
    maths2: "m2",
    mathematics1: "m1",
    mathematics2: "m2",
    math1: "m1",
    math2: "m2",
    chem: "chem",
    chemistry: "chemistry",
    physics: "physics",
    phy: "physics",
    flat: "formal languages",
    toc: "formal languages",
    automata: "formal languages",
    "formal languages": "formal languages",
    cs: "computer science",
    cse: "computer science",
    ece: "electronics",
    electronics: "electronics",
    cc: "cloud computing",
    cloud: "cloud computing",
    "data science": "data science",
    algorithms: "algorithms",
    daa: "algorithms",
  }

  // Lab subject abbreviations
  const labAbbreviations = {
    "os lab": "operating systems lab",
    "operating system lab": "operating systems lab",
    "operating systems laboratory": "operating systems lab",
    "dbms lab": "dbms lab",
    "database lab": "dbms lab",
    "database management lab": "dbms lab",
    "database management systems laboratory": "dbms lab",
    "ds lab": "data structures lab",
    "data structures laboratory": "data structures lab",
    "dsa lab": "data structures lab",
    "wt lab": "web technologies lab",
    "web lab": "web technologies lab",
    "web technologies laboratory": "web technologies lab",
    "cn lab": "computer networks lab",
    "networks lab": "computer networks lab",
    "computer networks laboratory": "computer networks lab",
    "ml lab": "machine learning lab",
    "machine learning laboratory": "machine learning lab",
    "cd lab": "compiler design lab",
    "compiler lab": "compiler design lab",
    "compiler design laboratory": "compiler design lab",
    "cns lab": "cryptography lab",
    "crypto lab": "cryptography lab",
    "network security lab": "cryptography lab",
    "cryptography laboratory": "cryptography lab",
  }

  // Enhanced synonym dictionary for common terms with more variations for syllabus
  const synonymDictionary = {
    syllabus: [
      "curriculum",
      "course content",
      "subjects",
      "course structure",
      "program outline",
      "course",
      "courses",
      "syllabus",
      "sylabus",
      "sylabes",
      "sylabs",
      "syllabes",
      "ciriculum",
      "curiculum",
      "course plan",
      "study plan",
      "subject details",
      "course details",
      "program details",
      "subject outline",
      "course outline",
      "program structure",
      "academic plan",
      "study outline",
      "academic outline",
      "academic structure",
      "academic content",
      "study content",
      "subject content",
      "subject structure",
      "course syllabus",
      "subject syllabus",
      "program syllabus",
    ],
    transport: ["transportation", "travel", "commute", "vehicle", "commuting"],
    cafeteria: ["canteen", "food court", "mess", "dining", "food", "eat", "restaurant"],
    library: ["books", "study room", "reading", "reference", "journals"],
    sports: ["games", "athletics", "physical activities", "play", "sport", "exercise", "fitness"],
    hostel: ["accommodation", "dorm", "dormitory", "residence", "living", "stay"],
    admission: ["enrollment", "joining", "application", "apply", "register", "registration"],
    fee: ["fees", "cost", "payment", "expense", "tuition", "price"],
    placement: ["job", "career", "employment", "recruitment", "hiring", "internship", "opportunity"],
    faculty: ["professor", "teacher", "staff", "lecturer", "instructor", "teaching staff"],
    exam: ["examination", "test", "assessment", "evaluation", "quiz"],
    scholarship: ["financial aid", "grant", "fellowship", "funding", "assistance"],
    event: ["function", "program", "celebration", "fest", "activity", "competition", "workshop", "seminar"],
    lab: [
      "laboratory",
      "workshop",
      "practical",
      "experiment",
      "research facility",
      "practicals",
      "experiments",
      "lab work",
    ],
    "anti-ragging": ["ragging", "bullying", "harassment", "safety", "security", "protection"],
    "medical facilities": ["health center", "clinic", "hospital", "doctor", "nurse", "healthcare", "medical"],
    bus: ["buses", "college bus", "transport bus", "shuttle"],
    director: ["director", "head of institution", "college director"],
    principal: ["principal", "college principal", "head of college"],
    hod: ["hod", "head of department", "department head", "department chair"],
    departments: ["departments", "branches", "streams", "disciplines", "specializations"],
  }

  // Quick links
  const quickLinks = [
    { id: "ug-programs", text: "UG Programs", emoji: "🎓" },
    { id: "pg-programs", text: "PG Programs", emoji: "📚" },
    { id: "fee-structure", text: "Fee Structure", emoji: "💰" },
    { id: "campus-life", text: "Campus Life", emoji: "🏫" },
    { id: "contact-us", text: "Contact Us", emoji: "📞" },
    { id: "admissions", text: "Admissions", emoji: "📝" },
    { id: "placements", text: "Placements", emoji: "💼" },
  ]

  // Detect user's communication style
  const detectUserStyle = (query) => {
    const lowercaseQuery = query.toLowerCase()

    // Check for casual/informal language markers
    if (lowercaseQuery.includes("bro") || lowercaseQuery.includes("dude") || lowercaseQuery.includes("yo")) {
      return "bro"
    } else if (
      lowercaseQuery.includes("sup") ||
      lowercaseQuery.includes("hey") ||
      lowercaseQuery.includes("hiya") ||
      lowercaseQuery.includes("wassup") ||
      lowercaseQuery.includes("what's up") ||
      lowercaseQuery.includes("whats up")
    ) {
      return "casual"
    }

    return "formal" // Default to formal
  }

  // Get personality response based on user's style
  const getPersonalityResponse = (query) => {
    const lowercaseQuery = query.toLowerCase()

    // Update user style based on their query
    const detectedStyle = detectUserStyle(query)
    if (detectedStyle !== userStyle) {
      setUserStyle(detectedStyle)
    }

    // Check greetings - Fixed to properly respond to hi/hello/bye
    for (const [key, value] of Object.entries(personalityResponses.greetings[userStyle])) {
      if (lowercaseQuery === key || lowercaseQuery.includes(key)) {
        return value
      }
    }

    // Check personality queries
    for (const [key, value] of Object.entries(personalityResponses.personality[userStyle])) {
      if (lowercaseQuery.includes(key)) {
        return value
      }
    }

    return null
  }

  // Check if query is about lab syllabus
  const isLabSyllabusQuery = (query) => {
    const lowercaseQuery = query.toLowerCase()

    // First, explicitly check for lab-specific keywords
    const labKeywords = ["lab", "laboratory", "practical", "experiment"]
    const hasLabKeyword = labKeywords.some((keyword) => lowercaseQuery.includes(keyword))

    // If no lab keyword is present, it's not a lab query
    if (!hasLabKeyword) {
      return false
    }

    // Check for lab abbreviations
    for (const [abbr, _] of Object.entries(labAbbreviations)) {
      if (lowercaseQuery.includes(abbr)) {
        return true
      }
    }

    // Check if the query specifically asks about labs
    return labKeywords.some(
      (keyword) =>
        lowercaseQuery.includes(`${keyword} syllabus`) ||
        lowercaseQuery.includes(`${keyword} course`) ||
        lowercaseQuery.includes(`${keyword} curriculum`),
    )
  }

  // Enhanced function to check if query is about syllabus
  const isSyllabusQuery = (query) => {
    const lowercaseQuery = query.toLowerCase()
    const syllabusKeywords = synonymDictionary["syllabus"]

    // Special handling for syllabus
    if (syllabusKeywords.some((keyword) => lowercaseQuery.includes(keyword))) {
      // Make sure it's not asking about bus services when mentioning syllabus
      if (
        lowercaseQuery.includes("bus") &&
        (lowercaseQuery.includes("transport") ||
          lowercaseQuery.includes("travel") ||
          lowercaseQuery.includes("timing") ||
          lowercaseQuery.includes("route") ||
          lowercaseQuery.includes("service"))
      ) {
        return false
      }
      return true
    }

    // Check for subject abbreviations that might indicate a syllabus query
    for (const [abbr, subject] of Object.entries(subjectAbbreviations)) {
      if (lowercaseQuery.includes(abbr)) {
        // Check if it's likely a syllabus query by looking for context
        if (
          lowercaseQuery.includes("syllabus") ||
          lowercaseQuery.includes("course") ||
          lowercaseQuery.includes("subject") ||
          lowercaseQuery.includes("curriculum") ||
          lowercaseQuery.includes("teach") ||
          lowercaseQuery.includes("learn") ||
          lowercaseQuery.includes("study") ||
          lowercaseQuery.includes("content") ||
          lowercaseQuery.includes("topics") ||
          lowercaseQuery.includes("units") ||
          lowercaseQuery.includes("chapters") ||
          lowercaseQuery.includes("what is in") ||
          lowercaseQuery.includes("what's in") ||
          lowercaseQuery.includes("tell me about") ||
          lowercaseQuery.includes("show me") ||
          lowercaseQuery.includes("explain")
        ) {
          return true
        }
      }
    }

    return false
  }

  // Get lab syllabus information
  const getLabSyllabusInfo = (query) => {
    const lowercaseQuery = query.toLowerCase()

    // First check for lab abbreviations
    for (const [abbr, fullLab] of Object.entries(labAbbreviations)) {
      if (lowercaseQuery.includes(abbr)) {
        // If we have this lab in our knowledge base, return it
        if (knowledgeBase.labs[fullLab]) {
          return knowledgeBase.labs[fullLab]
        }
      }
    }

    // Check for specific lab mentions
    for (const [lab, content] of Object.entries(knowledgeBase.labs)) {
      if (lab.includes("lab") && lowercaseQuery.includes(lab)) {
        return content
      }
    }

    // Try to extract the subject name and check if there's a corresponding lab
    for (const [subject, _] of Object.entries(subjectAbbreviations)) {
      if (!subject.includes("lab") && lowercaseQuery.includes(subject) && lowercaseQuery.includes("lab")) {
        const labName = `${subject} lab`
        if (knowledgeBase.labs[labName]) {
          return knowledgeBase.labs[labName]
        }
      }
    }

    // If no specific lab is found but it's a lab query
    if (isLabSyllabusQuery(query)) {
      return "I can provide information about various lab syllabi including Operating Systems Lab, DBMS Lab, Data Structures Lab, Web Technologies Lab, Computer Networks Lab, Machine Learning Lab, Compiler Design Lab, and Cryptography Lab. Please specify which lab syllabus you're interested in."
    }

    return null
  }

  // Enhanced function to get syllabus information from PDF knowledge base
  const getSyllabusInfo = (query) => {
    const lowercaseQuery = query.toLowerCase()

    // Check for specific subject mentions first with more direct matching
    if (
      lowercaseQuery.includes("os syllabus") ||
      lowercaseQuery.includes("operating system syllabus") ||
      lowercaseQuery === "os" ||
      lowercaseQuery === "operating systems"
    ) {
      return knowledgeBase.labs["operating systems"]
    }

    if (
      lowercaseQuery.includes("ds syllabus") ||
      lowercaseQuery.includes("data structure syllabus") ||
      lowercaseQuery === "ds" ||
      lowercaseQuery === "data structures"
    ) {
      return knowledgeBase.labs["data structures"]
    }

    if (
      lowercaseQuery.includes("dbms syllabus") ||
      lowercaseQuery.includes("database syllabus") ||
      lowercaseQuery === "dbms" ||
      lowercaseQuery === "database management systems"
    ) {
      return knowledgeBase.labs["dbms"]
    }

    if (
      lowercaseQuery.includes("m1 syllabus") ||
      lowercaseQuery.includes("mathematics 1 syllabus") ||
      lowercaseQuery === "m1" ||
      lowercaseQuery === "mathematics 1"
    ) {
      return knowledgeBase.labs["m1"]
    }

    if (
      lowercaseQuery.includes("m2 syllabus") ||
      lowercaseQuery.includes("mathematics 2 syllabus") ||
      lowercaseQuery === "m2" ||
      lowercaseQuery === "mathematics 2"
    ) {
      return knowledgeBase.labs["m2"]
    }

    if (lowercaseQuery.includes("chemistry syllabus") || lowercaseQuery === "chemistry" || lowercaseQuery === "chem") {
      return knowledgeBase.labs["chemistry"]
    }

    if (
      lowercaseQuery.includes("flat syllabus") ||
      lowercaseQuery.includes("toc syllabus") ||
      lowercaseQuery.includes("automata syllabus") ||
      lowercaseQuery === "flat" ||
      lowercaseQuery === "toc" ||
      lowercaseQuery === "automata" ||
      lowercaseQuery === "formal languages"
    ) {
      return knowledgeBase.labs["formal languages"]
    }

    if (
      lowercaseQuery.includes("web technologies syllabus") ||
      lowercaseQuery.includes("wt syllabus") ||
      lowercaseQuery === "web technologies" ||
      lowercaseQuery === "wt"
    ) {
      return knowledgeBase.labs["web technologies"]
    }

    if (
      lowercaseQuery.includes("cn syllabus") ||
      lowercaseQuery.includes("computer networks syllabus") ||
      lowercaseQuery === "cn" ||
      lowercaseQuery === "computer networks"
    ) {
      return knowledgeBase.labs["computer networks"]
    }

    if (
      lowercaseQuery.includes("ai syllabus") ||
      lowercaseQuery.includes("artificial intelligence syllabus") ||
      lowercaseQuery === "ai" ||
      lowercaseQuery === "artificial intelligence"
    ) {
      return knowledgeBase.labs["artificial intelligence"]
    }

    // Check for lab syllabi
    if (lowercaseQuery.includes("os lab") || lowercaseQuery.includes("operating systems lab")) {
      return knowledgeBase.labs["operating systems lab"]
    }

    if (lowercaseQuery.includes("dbms lab") || lowercaseQuery.includes("database lab")) {
      return knowledgeBase.labs["dbms lab"]
    }

    if (lowercaseQuery.includes("ds lab") || lowercaseQuery.includes("data structures lab")) {
      return knowledgeBase.labs["data structures lab"]
    }

    // Check for subject abbreviations with more flexible matching
    for (const [abbr, fullSubject] of Object.entries(subjectAbbreviations)) {
      if (lowercaseQuery.includes(abbr)) {
        if (knowledgeBase.labs[fullSubject]) {
          return knowledgeBase.labs[fullSubject]
        }
      }
    }

    // Check for lab abbreviations
    for (const [abbr, fullLab] of Object.entries(labAbbreviations)) {
      if (lowercaseQuery.includes(abbr)) {
        if (knowledgeBase.labs[fullLab]) {
          return knowledgeBase.labs[fullLab]
        }
      }
    }

    // If no specific course is found but it's a syllabus query
    if (isSyllabusQuery(query)) {
      return "I can provide syllabus information for various courses like Operating Systems (OS), Data Structures (DS), DBMS, Mathematics (M1/M2), Chemistry, Formal Languages (FLAT/TOC), Web Technologies, Computer Networks, Artificial Intelligence, and more. Please specify which course syllabus you're interested in."
    }

    return null
  }

  // Check if query is related to NNRG
  const isNNRGRelated = (query) => {
    const lowercaseQuery = query.toLowerCase()

    // Check if query contains NNRG
    if (lowercaseQuery.includes("nnrg") || lowercaseQuery.includes("nalla") || lowercaseQuery.includes("college")) {
      return true
    }

    // Check if query is about education or college-related topics
    const educationKeywords = [
      "course",
      "program",
      "admission",
      "fee",
      "campus",
      "faculty",
      "student",
      "class",
      "lecture",
      "exam",
      "semester",
      "degree",
      "syllabus",
      "library",
      "hostel",
      "placement",
      "scholarship",
      "professor",
      "teacher",
      "study",
      "education",
      "university",
      "college",
      "academic",
      "school",
      "department",
      "director",
      "principal",
      "hod",
      "chairman",
    ]

    // Check if query contains any education keywords
    for (const keyword of educationKeywords) {
      if (lowercaseQuery.includes(keyword)) {
        return true
      }
    }

    // Check if query is about any topic in our knowledge base
    for (const category in knowledgeBase) {
      for (const key in knowledgeBase[category]) {
        if (lowercaseQuery.includes(key)) {
          return true
        }
      }
    }

    // Check synonyms
    for (const [term, synonyms] of Object.entries(synonymDictionary)) {
      if (synonyms.some((synonym) => lowercaseQuery.includes(synonym))) {
        return true
      }
    }

    // Check for basic greetings - consider them related to allow greeting responses
    const basicGreetings = [
      "hi",
      "hello",
      "hey",
      "good morning",
      "good afternoon",
      "good evening",
      "bye",
      "goodbye",
      "thanks",
      "thank you",
    ]
    if (basicGreetings.some((greeting) => lowercaseQuery === greeting || lowercaseQuery.includes(greeting))) {
      return true
    }

    // Check for questions about the bot itself
    const botQuestions = ["who are you", "what are you", "what can you do", "how are you", "your name"]
    if (botQuestions.some((question) => lowercaseQuery.includes(question))) {
      return true
    }

    return false
  }

  // Expand query with synonyms for better matching
  const expandQueryWithSynonyms = (query) => {
    const lowercaseQuery = query.toLowerCase()
    let expandedQuery = lowercaseQuery

    // Add synonyms to the query
    for (const [term, synonyms] of Object.entries(synonymDictionary)) {
      for (const synonym of synonyms) {
        if (lowercaseQuery.includes(synonym)) {
          expandedQuery += " " + term // Add the main term
          break
        }
      }
    }

    // Add full subject names for abbreviations
    for (const [abbr, fullSubject] of Object.entries(subjectAbbreviations)) {
      if (lowercaseQuery.includes(abbr)) {
        expandedQuery += " " + fullSubject
      }
    }

    // Add full lab names for abbreviations
    for (const [abbr, fullLab] of Object.entries(labAbbreviations)) {
      if (lowercaseQuery.includes(abbr)) {
        expandedQuery += " " + fullLab
      }
    }

    return expandedQuery
  }

  // Find rule-based answer using NLP techniques
  const findRuleBasedAnswer = (query) => {
    // Expand query with synonyms
    const expandedQuery = expandQueryWithSynonyms(query)
    const tokens = tokenizer.tokenize(expandedQuery.toLowerCase())
    const stemmedTokens = tokens.map((token) => stemmer.stem(token))

    // First check for personality responses
    const personalityResponse = getPersonalityResponse(query)
    if (personalityResponse) return personalityResponse

    // Check for syllabus queries first - this is the key change
    if (isSyllabusQuery(query)) {
      const syllabusInfo = getSyllabusInfo(query)
      if (syllabusInfo) return syllabusInfo
    }

    // Check for lab syllabus queries
    if (isLabSyllabusQuery(query)) {
      const labSyllabusInfo = getLabSyllabusInfo(query)
      if (labSyllabusInfo) return labSyllabusInfo
    }

    // Rest of the function remains the same...

    // Special case handling for syllabus vs transport confusion
    // Check if it's about transportation/buses
    if (
      expandedQuery.includes("bus") &&
      (expandedQuery.includes("transport") ||
        expandedQuery.includes("travel") ||
        expandedQuery.includes("timing") ||
        expandedQuery.includes("route") ||
        expandedQuery.includes("service"))
    ) {
      return knowledgeBase.facilities.transport
    }

    // Check for date and time queries
    if (expandedQuery.includes("date") || expandedQuery.includes("today")) {
      return knowledgeBase.general.date()
    }

    if (expandedQuery.includes("time") || expandedQuery.includes("now")) {
      return knowledgeBase.general.time()
    }

    // Check for specific facility queries using expanded query
    if (stemmedTokens.some((token) => ["sport", "game", "play", "athlet", "exercis"].includes(token))) {
      return knowledgeBase.facilities.sports
    }

    if (stemmedTokens.some((token) => ["cafeteria", "canteen", "food", "eat", "dining", "meal"].includes(token))) {
      return knowledgeBase.facilities.cafeteria
    }

    if (stemmedTokens.some((token) => ["librari", "book", "read", "studi", "journal"].includes(token))) {
      return knowledgeBase.facilities.library
    }

    if (stemmedTokens.some((token) => ["lab", "laboratori", "workshop", "practic", "experi"].includes(token))) {
      return knowledgeBase.facilities.labs
    }

    if (stemmedTokens.some((token) => ["event", "fest", "celebr", "function", "activ"].includes(token))) {
      return knowledgeBase.events.upcoming
    }

    // Check for anti-ragging and medical facilities
    if (stemmedTokens.some((token) => ["ragging", "bully", "harass", "safety", "secur"].includes(token))) {
      return knowledgeBase.facilities["anti-ragging"]
    }

    if (stemmedTokens.some((token) => ["medic", "health", "doctor", "clinic", "hospital"].includes(token))) {
      return knowledgeBase.facilities["medical facilities"]
    }

    if (stemmedTokens.some((token) => ["hostel", "accommod", "dorm", "resid", "stay"].includes(token))) {
      return knowledgeBase.facilities["hostel accommodation"]
    }

    if (stemmedTokens.some((token) => ["wifi", "internet", "connect", "network"].includes(token))) {
      return knowledgeBase.facilities["wi-fi campus"]
    }

    // Check for specific college queries
    for (const [key, value] of Object.entries(knowledgeBase.college)) {
      if (expandedQuery.includes(key)) {
        return value
      }
    }

    // Check for specific queries
    if (expandedQuery.includes("dean")) {
      return knowledgeBase.about.dean
    }

    // More specific check for NNRG to avoid returning the general info for every query with "nnrg"
    if (
      expandedQuery === "nnrg" ||
      expandedQuery === "about nnrg" ||
      expandedQuery === "tell me about nnrg" ||
      expandedQuery === "what is nnrg"
    ) {
      return knowledgeBase.about.nnrg
    }

    // Check categories
    for (const categoryKey in knowledgeBase) {
      const category = knowledgeBase[categoryKey]
      for (const [key, value] of Object.entries(category)) {
        if (expandedQuery.includes(key)) {
          if (typeof value === "function") {
            return value()
          }
          return value
        }
      }
    }

    // Additional specific checks
    if (stemmedTokens.some((token) => ["program", "cours", "degre", "studi"].includes(token))) {
      return knowledgeBase.academics["ug programs"]
    }

    if (stemmedTokens.some((token) => ["fee", "cost", "tuition", "payment", "expens"].includes(token))) {
      return knowledgeBase.academics["fee structure"]
    }

    // Check previous conversations for similar queries
    if (conversationContext.length > 0) {
      for (const prevConversation of conversationContext) {
        const similarity = calculateSimilarity(expandedQuery, prevConversation.query)
        if (similarity > 0.7) {
          // Threshold for similarity
          return prevConversation.response
        }
      }
    }

    return null
  }

  // Calculate similarity between two strings (simple implementation)
  const calculateSimilarity = (str1, str2) => {
    const tokens1 = tokenizer.tokenize(str1.toLowerCase())
    const tokens2 = tokenizer.tokenize(str2.toLowerCase())

    const stemmed1 = tokens1.map((token) => stemmer.stem(token))
    const stemmed2 = tokens2.map((token) => stemmer.stem(token))

    // Count matching tokens
    let matches = 0
    for (const token of stemmed1) {
      if (stemmed2.includes(token)) {
        matches++
      }
    }

    // Calculate Jaccard similarity
    const union = new Set([...stemmed1, ...stemmed2]).size
    return union === 0 ? 0 : matches / union
  }

  // Format message text with links and line breaks
  const formatMessageText = (text) => {
    // Replace URLs with clickable links
    const urlRegex = /(https?:\/\/[^\s]+)/g
    const withLinks = text.replace(
      urlRegex,
      (url) => `<a href="${url}" target="_blank" rel="noopener noreferrer">${url}</a>`,
    )

    // Ensure line breaks are preserved
    return withLinks.replace(/\n/g, "<br>")
  }

  // Reset chat
  const resetChat = () => {
    setMessages([
      {
        type: "bot",
        text: "👋 Hi! I'm your NNRG Virtual Assistant. I'm here to help with information about our college, programs, facilities, and more. How can I help you today?",
      },
    ])
    setConversationContext([])
    setUserStyle("formal")
  }

  // Handle sending messages
  const sendMessage = async () => {
    if (!inputValue.trim() || isLoading) return

    // Add user message
    const updatedMessages = [...messages, { type: "user", text: inputValue.trim() }]
    setMessages(updatedMessages)
    setInputValue("")
    setIsLoading(true)
    setIsThinking(true)

    try {
      // Check if query is related to NNRG
      if (!isNNRGRelated(inputValue.trim())) {
        const offTopicResponse =
          userStyle === "bro"
            ? "Sorry bro, I was built specifically to answer questions about NNRG college. Try asking me about our programs, campus, or facilities instead!"
            : userStyle === "casual"
              ? "Sorry, I was built specifically to answer questions about NNRG college. Try asking me about our programs, campus, or facilities instead!"
              : "I apologize, but I was developed specifically to provide information about NNRG college. Please feel free to ask me about our academic programs, campus facilities, admissions process, or any other NNRG-related topics."

        setMessages((prev) => [...prev, { type: "bot", text: offTopicResponse }])
        setIsLoading(false)
        setIsThinking(false)
        return
      }

      // First try to get a rule-based answer
      let botResponse = findRuleBasedAnswer(inputValue.trim())

      // If no rule-based answer, use OpenAI
      if (!botResponse) {
        try {
          // Get conversation history for context
          const conversationHistory = messages.slice(-6)

          // Call OpenAI API
          // const botResponse = await getOpenAIResponse(inputValue.trim(), conversationHistory, userStyle)
          const botResponse = await getAIResponse(inputValue.trim())
        } catch (error) {
          console.error("Error getting OpenAI response:", error)

          // Fallback response if OpenAI fails
          botResponse =
            userStyle === "bro"
              ? "I understand you're asking about that, bro. While I don't have specific information right now, you can find details on our website at https://nnrg.edu.in/ or contact our office directly."
              : userStyle === "casual"
                ? "I understand you're asking about that. While I don't have specific information right now, you can find details on our website at https://nnrg.edu.in/ or contact our office directly."
                : "I understand you're inquiring about that topic. While I don't have specific information at this moment, you can find comprehensive details on our official website at https://nnrg.edu.in/ or contact our administrative office directly for personalized assistance."
        }
      }

      // Add bot response
      setMessages((prev) => [...prev, { type: "bot", text: botResponse }])

      // Update conversation context for learning
      setConversationContext((prev) => [
        ...prev,
        {
          query: inputValue.trim(),
          response: botResponse,
          timestamp: new Date().toISOString(),
        },
      ])
    } catch (error) {
      console.error("Error getting response:", error)
      setMessages((prev) => [
        ...prev,
        {
          type: "bot",
          text: "I'm having trouble connecting right now. Please try again later or visit our website at https://nnrg.edu.in/ for information.",
        },
      ])
    } finally {
      setIsLoading(false)
      setIsThinking(false)
    }
  }

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault()
    if (!isLoading && inputValue.trim()) {
      sendMessage()
    }
  }

  // Handle quick link clicks
  const handleQuickLink = async (linkId) => {
    let queryText = ""
    let directAnswer = null

    switch (linkId) {
      case "ug-programs":
        queryText = "What UG programs does NNRG offer?"
        directAnswer = knowledgeBase.academics["ug programs"]
        break
      case "pg-programs":
        queryText = "What PG programs does NNRG offer?"
        directAnswer = knowledgeBase.academics["pg programs"]
        break
      case "fee-structure":
        queryText = "What is the fee structure?"
        directAnswer = knowledgeBase.academics["fee structure"]
        break
      case "campus-life":
        queryText = "Tell me about campus life"
        directAnswer = knowledgeBase.facilities.campus
        break
      case "contact-us":
        queryText = "How can I contact NNRG?"
        directAnswer = knowledgeBase.general.contact
        break
      case "admissions":
        queryText = "What is the admission procedure?"
        directAnswer = knowledgeBase.admissions.procedure
        break
      case "placements":
        queryText = "Tell me about placements"
        directAnswer = knowledgeBase.facilities.placements
        break
      default:
        queryText = linkId
    }

    setMessages((prev) => [...prev, { type: "user", text: queryText }])
    setIsThinking(true)

    // Simulate processing delay
    setTimeout(() => {
      setMessages((prev) => [...prev, { type: "bot", text: directAnswer }])
      setIsThinking(false)

      // Update conversation context
      setConversationContext((prev) => [
        ...prev,
        {
          query: queryText,
          response: directAnswer,
          timestamp: new Date().toISOString(),
        },
      ])
    }, 500)
  }

  // Replace the existing getOpenAIResponse function with this:
  const getAIResponse = async (query) => {
    try {
      // Check if API key is available
      if (!process.env.NEXT_PUBLIC_OPENAI_API_KEY) {
        console.error("OpenAI API key is missing")
        return "I'm currently operating with limited capabilities. I can answer basic questions about NNRG, but for more detailed information, please visit our website at https://nnrg.edu.in/ or contact our office directly."
      }

      // Get conversation history for context
      const conversationHistory = messages.slice(-6)

      // Call OpenAI API through our service
      return await getOpenAIResponse(query, conversationHistory, userStyle)
    } catch (error) {
      console.error("Error getting OpenAI response:", error)
      throw error
    }
  }

  return (
    <>
      {/* Chat Widget */}
      <div className={`chat-widget ${isChatOpen ? "chat-open" : "chat-hidden"}`} ref={chatWidgetRef}>
        {/* Chat Header */}
        <div className="chat-header">
          <div className="header-content">
            <div className="avatar">
              <Image src="/images/nnrg-logo-small.png" alt="NNRG" width={36} height={36} className="avatar-img" />
            </div>
            <div className="header-text">
              <span className="header-title">NNRG Assistant</span>
              <span className="header-status">Online</span>
            </div>
          </div>
          <div className="header-actions">
            <button className="icon-button" title="Reset conversation" onClick={resetChat}>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"></path>
                <path d="M3 3v5h5"></path>
                <path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16"></path>
                <path d="M16 21h5v-5"></path>
              </svg>
            </button>
            <button className="icon-button" onClick={() => setIsChatOpen(false)}>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M18 6 6 18"></path>
                <path d="m6 6 12 12"></path>
              </svg>
            </button>
          </div>
        </div>

        {/* Quick Links */}
        <div className="quick-links">
          {quickLinks.map((link) => (
            <button key={link.id} className="quick-link-button" onClick={() => handleQuickLink(link.id)}>
              <span className="quick-link-icon">{link.emoji}</span>
              <span>{link.text}</span>
            </button>
          ))}
        </div>

        {/* Chat Messages */}
        <div className="chat-messages" ref={chatBodyRef}>
          {messages.map((message, index) => (
            <div key={index} className={`message ${message.type}`}>
              {message.type === "bot" && (
                <div className="bot-avatar">
                  <Image
                    src="/images/nnrg-logo-small.png"
                    alt="NNRG"
                    width={28}
                    height={28}
                    className="bot-avatar-img"
                  />
                </div>
              )}
              <div className="message-content" dangerouslySetInnerHTML={{ __html: formatMessageText(message.text) }} />
            </div>
          ))}

          {isThinking && (
            <div className="message bot">
              <div className="bot-avatar">
                <Image src="/images/nnrg-logo-small.png" alt="NNRG" width={28} height={28} className="bot-avatar-img" />
              </div>
              <div className="typing-indicator">
                <span></span>
                <span></span>
                <span></span>
              </div>
            </div>
          )}
        </div>

        {/* Chat Footer */}
        <div className="chat-footer">
          <form onSubmit={handleSubmit} className="input-container">
            <input
              type="text"
              placeholder="Type your message..."
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              disabled={isLoading}
            />
            <button className="send-button" type="submit" disabled={!inputValue.trim() || isLoading}>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="m22 2-7 20-4-9-9-4Z"></path>
                <path d="M22 2 11 13"></path>
              </svg>
            </button>
          </form>
          <p className="disclaimer">
            This AI assistant provides general information. For specific inquiries, please contact NNRG directly.
          </p>
        </div>
      </div>

      {/* Chat Toggle Button with Message Bubble */}
      <div className="chat-toggle-container">
        {showChatBubble && !isChatOpen && <div className="chat-bubble">👋 Hi! How can I help you today?</div>}
        <button className="chat-toggle-btn" onClick={() => setIsChatOpen(!isChatOpen)} aria-label="Toggle chat">
          <div className="chat-toggle-pulse"></div>
          <div className="chat-toggle-icon">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
            </svg>
          </div>
        </button>
      </div>
    </>
  )
}
