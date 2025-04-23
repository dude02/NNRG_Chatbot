"use client"

import { useState, useEffect, useRef } from "react"
import OpenAI from "openai"

// Initialize OpenAI configuration
const openai = new OpenAI({
  apiKey: process.env.NEXT_PUBLIC_OPENAI_API_KEY || "",
  dangerouslyAllowBrowser: true, // Note: In production, API calls should be made from the server
})

// Add a function to check if the API key is available
const isApiKeyAvailable = () => {
  return !!process.env.NEXT_PUBLIC_OPENAI_API_KEY
}

export default function Chatbot() {
  const [isChatOpen, setIsChatOpen] = useState(false)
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
  const [showChatBubble, setShowChatBubble] = useState(true)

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

  // Comprehensive syllabus knowledge base from the PDF
  const syllabusKnowledgeBase = {
    // Course structure
    "course structure":
      "The B.Tech in Computer Science and Engineering program consists of 8 semesters spread across 4 years. The curriculum includes core subjects, professional electives, open electives, and mandatory courses. Each semester has a mix of theory and practical courses with associated credits.",

    // First year courses
    "first year":
      "First year B.Tech CSE includes subjects like Mathematics-I, Chemistry, Basic Electrical Engineering, Engineering Workshop, English, Programming for Problem Solving, Applied Physics, and Engineering Graphics, along with respective labs.",
    "first year first semester":
      "First year first semester includes: Mathematics-I, Chemistry, Basic Electrical Engineering, Engineering Workshop, English, Engineering Chemistry Lab, English Language and Communication Skills Lab, and Basic Electrical Engineering Lab.",
    "first year second semester":
      "First year second semester includes: Mathematics-II, Applied Physics, Programming for Problem Solving, Engineering Graphics, Applied Physics Lab, Programming for Problem Solving Lab, and Environmental Science (mandatory course).",

    // Second year courses
    "second year":
      "Second year B.Tech CSE includes subjects like Analog and Digital Electronics, Data Structures, Computer Oriented Statistical Methods, Computer Organization and Architecture, Object Oriented Programming using C++, Discrete Mathematics, Business Economics & Financial Analysis, Operating Systems, Database Management Systems, and Java Programming, along with respective labs.",
    "second year first semester":
      "Second year first semester includes: Analog and Digital Electronics, Data Structures, Computer Oriented Statistical Methods, Computer Organization and Architecture, Object Oriented Programming using C++, Analog and Digital Electronics Lab, Data Structures Lab, IT Workshop Lab, C++ Programming Lab, and Gender Sensitization Lab.",
    "second year second semester":
      "Second year second semester includes: Discrete Mathematics, Business Economics & Financial Analysis, Operating Systems, Database Management Systems, Java Programming, Operating Systems Lab, Database Management Systems Lab, Java Programming Lab, and Constitution of India (mandatory course).",

    // Third year courses
    "third year":
      "Third year B.Tech CSE includes subjects like Formal Languages & Automata Theory, Software Engineering, Computer Networks, Web Technologies, Professional Electives, Machine Learning, Compiler Design, Design and Analysis of Algorithms, along with respective labs.",
    "third year first semester":
      "Third year first semester includes: Formal Languages & Automata Theory, Software Engineering, Computer Networks, Web Technologies, Professional Elective-I, Professional Elective-II, Software Engineering Lab, Computer Networks & Web Technologies Lab, Advanced Communication Skills Lab, and mandatory courses on Intellectual Property Rights and Fundamentals of AI.",
    "third year second semester":
      "Third year second semester includes: Machine Learning, Compiler Design, Design and Analysis of Algorithms, Professional Elective-III, Open Elective-I, Machine Learning Lab, Compiler Design Lab, Professional Elective-III Lab, and mandatory courses on Environmental Science and Cyber Security.",

    // Fourth year courses
    "fourth year":
      "Fourth year B.Tech CSE includes subjects like Cryptography & Network Security, Data Mining, Professional Electives, Open Electives, Organizational Behaviour, along with project work and internship.",
    "fourth year first semester":
      "Fourth year first semester includes: Cryptography & Network Security, Data Mining, Professional Elective-IV, Professional Elective-V, Open Elective-II, Cryptography & Network Security Lab, Industrial Oriented Mini Project/Summer Internship, Seminar, and Project Stage-I.",
    "fourth year second semester":
      "Fourth year second semester includes: Organizational Behaviour, Professional Elective-VI, Open Elective-III, and Project Stage-II.",

    // Professional Electives
    "professional electives":
      "Professional Electives in B.Tech CSE include: Information Theory & Coding, Advanced Computer Architecture, Data Analytics, Image Processing, Principles of Programming Languages, Computer Graphics, Advanced Operating Systems, Information Retrieval Systems, Distributed Databases, Natural Language Processing, Concurrent Programming, Network Programming, Scripting Languages, Mobile Application Development, Software Testing Methodologies, Graph Theory, Introduction to Embedded Systems, Artificial Intelligence, Cloud Computing, Ad-hoc & Sensor Networks, Advanced Algorithms, Real Time Systems, Soft Computing, Internet of Things, Software Process & Project Management, Computational Complexity, Distributed Systems, Neural Networks & Deep Learning, Human Computer Interaction, and Cyber Forensics.",

    // Detailed syllabus for specific subjects
    "formal languages and automata theory":
      "Formal Languages and Automata Theory (21CS501PC) covers: Introduction to Finite Automata, Nondeterministic Finite Automata, Deterministic Finite Automata, Regular Expressions, Pumping Lemma for Regular Languages, Closure Properties of Regular Languages, Context-Free Grammars, Push Down Automata, Normal Forms for Context-Free Grammars, Pumping Lemma for Context-Free Languages, Closure Properties of Context-Free Languages, Turing Machines, and Undecidability.",

    "software engineering":
      "Software Engineering (21CS502PC) covers: Introduction to Software Engineering, A Generic view of process, Process models, Software Requirements, Requirements engineering process, System models, Design Engineering, Creating an architectural design, Testing Strategies, Product metrics, Metrics for Process and Products, Risk management, and Quality Management.",

    "computer networks": `Computer Networks Syllabus (CSE-503PC):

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
- Quality of Service`,

    "web technologies": `Web Technologies Syllabus (CSE-504PC):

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
- Introduction to Angular/React`,

    "machine learning": `Machine Learning Syllabus (CSE-601PC):

Unit 1: Introduction to ML
- Types of Machine Learning
- Supervised vs Unsupervised Learning
- Model Evaluation Metrics
- Bias-Variance Tradeoff

Unit 2: Regression and Classification
- Linear and Logistic Regression
- Decision Trees
- Naive Bayes Classifier
- Support Vector Machines

Unit 3: Neural Networks
- Perceptrons
- Multilayer Networks
- Backpropagation
- Deep Learning Fundamentals

Unit 4: Unsupervised Learning
- Clustering Algorithms
- K-means and Hierarchical Clustering
- Dimensionality Reduction
- Principal Component Analysis

Unit 5: Advanced Topics
- Reinforcement Learning
- Ensemble Methods
- Genetic Algorithms
- Practical Applications`,

    "compiler design": `Compiler Design Syllabus (CSE-602PC):

Unit 1: Introduction to Compilers
- Compiler Structure
- Lexical Analysis
- Regular Expressions
- Finite Automata

Unit 2: Syntax Analysis
- Context-Free Grammars
- Top-Down Parsing
- Bottom-Up Parsing
- LR Parsers

Unit 3: Semantic Analysis
- Syntax-Directed Definitions
- Type Checking
- Symbol Tables
- Intermediate Code Generation

Unit 4: Runtime Environments
- Storage Organization
- Parameter Passing
- Symbol Table Management
- Memory Allocation

Unit 5: Code Optimization
- Basic Blocks and Flow Graphs
- Code Optimization Techniques
- Loop Optimization
- Code Generation`,

    "design and analysis of algorithms": `Design and Analysis of Algorithms Syllabus (CSE-603PC):

Unit 1: Algorithm Analysis
- Asymptotic Notation
- Recurrence Relations
- Master Theorem
- Amortized Analysis

Unit 2: Divide and Conquer
- Binary Search
- Merge Sort and Quick Sort
- Strassen's Matrix Multiplication
- Closest Pair of Points

Unit 3: Dynamic Programming
- Optimal Substructure
- Memoization
- Longest Common Subsequence
- Knapsack Problem

Unit 4: Greedy Algorithms
- Activity Selection
- Huffman Coding
- Minimum Spanning Trees
- Dijkstra's Algorithm

Unit 5: Advanced Topics
- NP-Completeness
- Approximation Algorithms
- Randomized Algorithms
- String Matching Algorithms`,

    "cryptography and network security": `Cryptography and Network Security Syllabus (CSE-701PC):

Unit 1: Introduction to Security
- Security Concepts and Principles
- Attacks and Services
- Security Mechanisms
- Cryptographic Algorithms

Unit 2: Symmetric Key Cryptography
- DES, AES, and Blowfish
- Block Cipher Modes
- Stream Ciphers
- Key Distribution

Unit 3: Asymmetric Key Cryptography
- RSA Algorithm
- Diffie-Hellman Key Exchange
- Digital Signatures
- Public Key Infrastructure

Unit 4: Network Security
- Authentication Protocols
- Email Security
- IP Security
- Web Security

Unit 5: System Security
- Firewalls and IDS
- Malware and Countermeasures
- Security Policies
- Ethical Hacking`,

    "data mining": `Data Mining Syllabus (CSE-702PC):

Unit 1: Introduction to Data Mining
- Data Mining Process
- Data Preprocessing
- Data Warehousing
- OLAP Operations

Unit 2: Association Rule Mining
- Frequent Itemset Generation
- Apriori Algorithm
- FP-Growth Algorithm
- Association Rule Generation

Unit 3: Classification
- Decision Trees
- Bayesian Classification
- Rule-Based Classification
- Model Evaluation

Unit 4: Clustering
- Partitioning Methods
- Hierarchical Methods
- Density-Based Methods
- Grid-Based Methods

Unit 5: Advanced Topics
- Outlier Analysis
- Time Series Analysis
- Web Mining
- Text Mining`,

    "organizational behaviour":
      "Organizational Behaviour (21SM801MS) covers: Introduction to OB, Cognitive Processes, Dynamics of OB, Power and Politics, and Leading High performance.",

    // Lab courses
    "software engineering lab":
      "Software Engineering Lab (21CS505PC) includes exercises on: Development of problem statement, Preparation of Software Requirement Specification Document, Design Documents and Testing Phase related documents, Preparation of Software Configuration Management and Risk Management related documents, Study and usage of Design phase CASE tools, Performing Design using CASE tools, and Developing test cases for unit testing, integration testing, and various testing techniques.",

    "computer networks and web technologies lab":
      "Computer Networks and Web Technologies Lab (21CS506PC) includes experiments on: Data link layer framing methods, CRC code computation, Sliding window protocol, Dijsktra's algorithm, Broadcast tree for subnet, Distance vector routing algorithm, Data encryption and decryption, Congestion control using Leaky bucket algorithm, Frame sorting technique, Wireshark packet capture and analysis, Nmap scanning, NS2 Simulator, and Web Technologies experiments with PHP, HTML, XML, Servlets, and JSP.",

    "machine learning lab":
      "Machine Learning Lab (21CS604PC) includes experiments on: Applying Baye's rule, Extracting data from database, k-nearest neighbours classification, k-means clustering, Naive Bayes theorem, Linear regression, Genetic algorithm, and Back-propagation algorithm.",

    "compiler design lab":
      "Compiler Design Lab (21CS605PC) includes experiments on: LEX Program to scan reserved words & Identifiers, Implementing Predictive Parsing algorithm, Generating three address code, Implementing SLR(1) Parsing algorithm, and Designing LALR bottom up parser.",

    "cryptography and network security lab":
      "Cryptography and Network Security Lab (21CS703PC) includes experiments on: XOR operations, Encryption and decryption using various algorithms (Ceaser cipher, Substitution cipher, Hill Cipher, DES, Blowfish, Rijndael, RC4, RSA), Diffie-Hellman Key Exchange mechanism, and Message digest calculation using SHA-1 and MD5 algorithms.",

    // Professional Elective Labs
    "concurrent programming lab":
      "Concurrent Programming Lab (21CS621PE) includes experiments on: Two-thread mutual exclusion algorithm (Peterson's Algorithm), Filter Lock algorithm, Lamport's Bakery Algorithm, Lock-based concurrent FIFO queue, Consensus object using read-write registers, and Concurrent List, Stack, and FIFO queue data structures.",

    "network programming lab":
      "Network Programming Lab (21CS622PE) includes experiments on: Inter Process Communication, Shared memory with semaphores, TCP iterative and concurrent client-server applications, File transfer, Multiplexing with select and poll, UDP client-server applications, and RPC application.",

    "scripting languages lab":
      "Scripting Languages Lab (21CS623PE) includes experiments on: Ruby scripts for string operations, file operations, mathematical operations, and data structures; TCL scripts for factorial, list operations, and file operations; and Perl scripts for mathematical operations, list manipulation, string operations, and file operations.",

    "mobile application development lab":
      "Mobile Application Development Lab (21CS624PE) includes experiments on: Creating Android applications with various UI components, layouts, fragments, intents, notifications, file operations, database operations, and web services.",

    "software testing methodologies lab":
      "Software Testing Methodologies Lab (21CS625PE) includes experiments on: Recording in context sensitive and analog mode, GUI checkpoint testing, Bitmap checkpoint testing, Database checkpoint testing, Data driven testing, Batch testing, and Test case for calculator in windows application.",
    "operating systems": `Operating Systems Syllabus (CSE-403PC):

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
- Security Problems and Solutions`,
    "data structures": `Data Structures Syllabus (CSE-302PC):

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
- External Sorting`,
    "database management systems": `Database Management Systems Syllabus (CSE-305PC):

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
- Big Data and NoSQL`,
    "artificial intelligence": `Artificial Intelligence Syllabus (CSE-PE-I):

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
- Expert Systems`,

    "cloud computing": `Cloud Computing Syllabus (CSE-PE-IV):

Unit 1: Introduction to Cloud
- Cloud Computing Concepts
- Service Models (IaaS, PaaS, SaaS)
- Deployment Models
- Virtualization

Unit 2: Cloud Architecture
- Cloud Infrastructure
- Resource Management
- Storage Systems
- Networking in Cloud

Unit 3: Cloud Platforms
- AWS, Azure, and Google Cloud
- Cloud Services
- Containers and Kubernetes
- Serverless Computing

Unit 4: Cloud Security
- Security Challenges
- Identity and Access Management
- Data Protection
- Compliance and Governance

Unit 5: Cloud Applications
- Cloud Application Design
- Microservices
- DevOps in Cloud
- Case Studies`,
  }

  // Function to check if query is about syllabus or course structure
  const isSyllabusQuery = (query) => {
    const lowercaseQuery = query.toLowerCase()
    const syllabusKeywords = [
      "syllabus",
      "course",
      "subject",
      "curriculum",
      "semester",
      "program",
      "lab",
      "laboratory",
      "experiment",
      "structure",
      "elective",
      "professional elective",
      "open elective",
      "first year",
      "second year",
      "third year",
      "fourth year",
      "1st year",
      "2nd year",
      "3rd year",
      "4th year",
      "1st sem",
      "2nd sem",
      "3rd sem",
      "4th sem",
      "5th sem",
      "6th sem",
      "7th sem",
      "8th sem",
    ]

    return syllabusKeywords.some((keyword) => lowercaseQuery.includes(keyword))
  }

  // Function to get syllabus information based on query
  const getSyllabusInfo = (query) => {
    const lowercaseQuery = query.toLowerCase()

    // Check for specific subject queries
    if (lowercaseQuery.includes("operating system") || lowercaseQuery.includes("os syllabus")) {
      return syllabusKnowledgeBase["operating systems"]
    } else if (lowercaseQuery.includes("data structure") || lowercaseQuery.includes("ds syllabus")) {
      return syllabusKnowledgeBase["data structures"]
    } else if (lowercaseQuery.includes("dbms") || lowercaseQuery.includes("database")) {
      return syllabusKnowledgeBase["database management systems"]
    } else if (lowercaseQuery.includes("computer network") || lowercaseQuery.includes("cn syllabus")) {
      return syllabusKnowledgeBase["computer networks"]
    } else if (lowercaseQuery.includes("web tech") || lowercaseQuery.includes("web technologies")) {
      return syllabusKnowledgeBase["web technologies"]
    } else if (lowercaseQuery.includes("machine learning") || lowercaseQuery.includes("ml syllabus")) {
      return syllabusKnowledgeBase["machine learning"]
    } else if (lowercaseQuery.includes("compiler") || lowercaseQuery.includes("compiler design")) {
      return syllabusKnowledgeBase["compiler design"]
    } else if (lowercaseQuery.includes("algorithm") || lowercaseQuery.includes("daa")) {
      return syllabusKnowledgeBase["design and analysis of algorithms"]
    } else if (lowercaseQuery.includes("cryptography") || lowercaseQuery.includes("network security")) {
      return syllabusKnowledgeBase["cryptography and network security"]
    } else if (lowercaseQuery.includes("data mining")) {
      return syllabusKnowledgeBase["data mining"]
    } else if (lowercaseQuery.includes("artificial intelligence") || lowercaseQuery.includes("ai syllabus")) {
      return syllabusKnowledgeBase["artificial intelligence"]
    } else if (lowercaseQuery.includes("cloud computing") || lowercaseQuery.includes("cloud syllabus")) {
      return syllabusKnowledgeBase["cloud computing"]
    }

    // Check for exact matches in the knowledge base
    for (const [key, value] of Object.entries(syllabusKnowledgeBase)) {
      if (lowercaseQuery.includes(key)) {
        return value
      }
    }

    // Check for subject code matches (e.g., 21CS501PC)
    const subjectCodeMatch = lowercaseQuery.match(/\d{2}[a-z]{2}\d{3}[a-z]{2}/i)
    if (subjectCodeMatch) {
      const subjectCode = subjectCodeMatch[0].toUpperCase()

      // Search for the subject code in the knowledge base values
      for (const [key, value] of Object.entries(syllabusKnowledgeBase)) {
        if (value.includes(subjectCode)) {
          return value
        }
      }
    }

    // If no exact match, try to find the most relevant information
    if (
      lowercaseQuery.includes("lab") ||
      lowercaseQuery.includes("laboratory") ||
      lowercaseQuery.includes("experiment")
    ) {
      // Query is about lab courses
      if (lowercaseQuery.includes("software engineering")) {
        return syllabusKnowledgeBase["software engineering lab"]
      } else if (lowercaseQuery.includes("computer networks") || lowercaseQuery.includes("web technologies")) {
        return syllabusKnowledgeBase["computer networks and web technologies lab"]
      } else if (lowercaseQuery.includes("machine learning")) {
        return syllabusKnowledgeBase["machine learning lab"]
      } else if (lowercaseQuery.includes("compiler")) {
        return syllabusKnowledgeBase["compiler design lab"]
      } else if (lowercaseQuery.includes("cryptography") || lowercaseQuery.includes("security")) {
        return syllabusKnowledgeBase["cryptography and network security lab"]
      } else if (lowercaseQuery.includes("concurrent")) {
        return syllabusKnowledgeBase["concurrent programming lab"]
      } else if (lowercaseQuery.includes("network programming")) {
        return syllabusKnowledgeBase["network programming lab"]
      } else if (lowercaseQuery.includes("scripting")) {
        return syllabusKnowledgeBase["scripting languages lab"]
      } else if (lowercaseQuery.includes("mobile") || lowercaseQuery.includes("android")) {
        return syllabusKnowledgeBase["mobile application development lab"]
      } else if (lowercaseQuery.includes("testing")) {
        return syllabusKnowledgeBase["software testing methodologies lab"]
      }

      // General response about labs
      return "I can provide information about various lab courses in the B.Tech CSE program, including Software Engineering Lab, Computer Networks and Web Technologies Lab, Machine Learning Lab, Compiler Design Lab, Cryptography and Network Security Lab, and various Professional Elective Labs. Please specify which lab you're interested in."
    }

    // Check for semester-specific queries
    if (lowercaseQuery.includes("semester") || lowercaseQuery.includes("sem")) {
      if (lowercaseQuery.includes("1st") || lowercaseQuery.includes("first")) {
        return syllabusKnowledgeBase["first year first semester"]
      } else if (lowercaseQuery.includes("2nd") || lowercaseQuery.includes("second")) {
        return syllabusKnowledgeBase["first year second semester"]
      } else if (lowercaseQuery.includes("3rd") || lowercaseQuery.includes("third")) {
        return syllabusKnowledgeBase["second year first semester"]
      } else if (lowercaseQuery.includes("4th") || lowercaseQuery.includes("fourth")) {
        return syllabusKnowledgeBase["second year second semester"]
      } else if (lowercaseQuery.includes("5th") || lowercaseQuery.includes("fifth")) {
        return syllabusKnowledgeBase["third year first semester"]
      } else if (lowercaseQuery.includes("6th") || lowercaseQuery.includes("sixth")) {
        return syllabusKnowledgeBase["third year second semester"]
      } else if (lowercaseQuery.includes("7th") || lowercaseQuery.includes("seventh")) {
        return syllabusKnowledgeBase["fourth year first semester"]
      } else if (lowercaseQuery.includes("8th") || lowercaseQuery.includes("eighth")) {
        return syllabusKnowledgeBase["fourth year second semester"]
      }
    }

    // Check for year-specific queries
    if (lowercaseQuery.includes("year")) {
      if (lowercaseQuery.includes("1st") || lowercaseQuery.includes("first")) {
        return syllabusKnowledgeBase["first year"]
      } else if (lowercaseQuery.includes("2nd") || lowercaseQuery.includes("second")) {
        return syllabusKnowledgeBase["second year"]
      } else if (lowercaseQuery.includes("3rd") || lowercaseQuery.includes("third")) {
        return syllabusKnowledgeBase["third year"]
      } else if (lowercaseQuery.includes("4th") || lowercaseQuery.includes("fourth")) {
        return syllabusKnowledgeBase["fourth year"]
      }
    }

    // Check for elective queries
    if (lowercaseQuery.includes("elective")) {
      if (lowercaseQuery.includes("professional")) {
        return syllabusKnowledgeBase["professional electives"]
      } else {
        return "The B.Tech CSE program includes both Professional Electives and Open Electives. Professional Electives are domain-specific courses that allow students to specialize in areas of interest within Computer Science. Open Electives allow students to explore courses from other departments or interdisciplinary areas."
      }
    }

    // General response about course structure
    if (
      lowercaseQuery.includes("course") ||
      lowercaseQuery.includes("structure") ||
      lowercaseQuery.includes("curriculum")
    ) {
      return syllabusKnowledgeBase["course structure"]
    }

    // If no specific match found, provide a general response
    return "I can provide information about the B.Tech CSE course structure, specific subjects, lab courses, and electives. Please specify which aspect of the curriculum you're interested in."
  }

  // Function to get response from OpenAI
  const getOpenAIResponse = async (query) => {
    try {
      // First check if it's a syllabus query
      if (isSyllabusQuery(query)) {
        const syllabusInfo = getSyllabusInfo(query)
        if (syllabusInfo) {
          return syllabusInfo
        }
      }

      // Check if API key is available
      if (!isApiKeyAvailable()) {
        console.error("OpenAI API key is missing")
        return "I'm having trouble accessing my knowledge base. Let me try to answer based on what I know directly about NNRG."
      }

      // Create a system message with context about NNRG
      const systemMessage = `
        You are an AI assistant for NNRG (Nalla Narasimha Reddy Education Society's Group of Institutions), 
        a premier educational institution in Hyderabad, India. 
        Provide helpful, accurate, and concise information about the college.
        Format your responses in a readable way with line breaks between paragraphs.
        If you don't know the answer, suggest the user to visit the official website or contact the college directly.
        Only answer questions related to NNRG or education. If asked about unrelated topics, politely explain you were developed specifically for NNRG-related queries.
        If asked who created you or who developed you, mention that you were developed by CSE B 4th year students.
        ${
          userStyle === "bro"
            ? 'Use casual, friendly language with terms like "bro" in your responses.'
            : userStyle === "casual"
              ? "Use casual, friendly language in your responses."
              : "Use professional, helpful language in your responses."
        }
      `

      const completion = await openai.chat.completions.create({
        model: "gpt-3.5-turbo",
        messages: [
          { role: "system", content: systemMessage },
          ...conversationContext.slice(-5).map((item) => ({ role: "user", content: item.query })),
          ...conversationContext.slice(-5).map((item) => ({ role: "assistant", content: item.response })),
          { role: "user", content: query },
        ],
        max_tokens: 500,
        temperature: 0.7,
      })

      const result = completion.choices[0].message.content
      return result
    } catch (error) {
      console.error("Error calling OpenAI API:", error)
      return null
    }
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

  // Function to determine if the query is related to NNRG
  const isNNRGRelated = (query) => {
    const lowercaseQuery = query.toLowerCase()
    const nnrgKeywords = [
      "nnrg",
      "nalla narasimha reddy",
      "chowdariguda",
      "ghatkesar",
      "b.tech",
      "m.tech",
      "mba",
      "mca",
      "computer science",
      "electronics",
      "mechanical",
      "civil engineering",
      "admissions",
      "placements",
      "campus",
      "facilities",
      "programs",
      "courses",
      "syllabus",
      "fee structure",
      "faculty",
      "hod",
      "principal",
      "ugc",
      "aicte",
      "jntuh",
      "autonomous",
      "library",
      "hostel",
      "transport",
      "sports",
      "events",
      "fest",
      "seminar",
      "workshop",
      "cse",
      "ece",
      "me",
      "ce",
      "ai&ml",
      "data science",
    ]

    return nnrgKeywords.some((keyword) => lowercaseQuery.includes(keyword))
  }

  // Function to find a rule-based answer
  const findRuleBasedAnswer = (query) => {
    // First check if it's a syllabus query
    if (isSyllabusQuery(query)) {
      const syllabusInfo = getSyllabusInfo(query)
      if (syllabusInfo) {
        return syllabusInfo
      }
    }

    return null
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

      // If no rule-based answer, use OpenAI if API key is available
      if (!botResponse) {
        if (isApiKeyAvailable()) {
          try {
            // Get conversation history for context
            const conversationHistory = messages.slice(-6)

            // Call OpenAI API
            botResponse = await getOpenAIResponse(inputValue.trim())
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
        } else {
          // No API key available, provide a fallback response
          botResponse =
            "I'm currently operating with limited capabilities. I can answer basic questions about NNRG, but for more detailed information, please visit our website at https://nnrg.edu.in/ or contact our office directly."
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

  // Handle quick link clicks
  const handleQuickLink = async (linkId) => {
    let queryText = ""
    let directAnswer = ""

    switch (linkId) {
      case "ug-programs":
        queryText = "What UG programs does NNRG offer?"
        directAnswer =
          "🎓 NNRG offers various undergraduate programs including:\n\n- B.Tech in Computer Science Engineering\n- B.Tech in Electronics & Communication\n- B.Tech in Mechanical Engineering\n- B.Tech in Civil Engineering\n- B.Tech in AI & ML\n- B.Tech in Data Science"
        break
      case "pg-programs":
        queryText = "What PG programs does NNRG offer?"
        directAnswer =
          "🎓 Our postgraduate programs include:\n\n- M.Tech in CSE\n- M.Tech in ECE\n- M.Tech in AI & ML\n- MBA\n- MCA"
        break
      case "fee-structure":
        queryText = "What is the fee structure?"
        directAnswer =
          "💰 The fee structure for 2024-25:\n\nB.Tech Programs:\n- CSE: ₹1,20,000/year\n- ECE: ₹1,15,000/year\n- Mechanical: ₹1,10,000/year\n\nPG Programs:\n- M.Tech: ₹85,000/year\n- MBA: ₹80,000/year"
        break
      case "campus-life":
        queryText = "Tell me about campus life"
        directAnswer =
          "🏫 NNRG campus features:\n\n- Modern laboratories\n- Digital library\n- Sports complex\n- Wi-Fi enabled campus\n- Cafeteria\n- Transport facilities\n- Hostel accommodation\n- Medical facilities"
        break
      case "contact-us":
        queryText = "How can I contact NNRG?"
        directAnswer =
          "📞 You can contact NNRG at:\n\nPhone: +91-8414-252644, 252645, 252646\nEmail: info@nnrg.edu.in\nAddress: Chowdariguda, Ghatkesar, Hyderabad"
        break
      case "admissions":
        queryText = "What is the admission procedure?"
        directAnswer =
          "📝 The admission procedure for B.Tech programs is based on state-level entrance exams. For more details, visit https://nnrg.edu.in/admissions/"
        break
      case "placements":
        queryText = "Tell me about placements"
        directAnswer =
          "💼 Our placement cell ensures excellent career opportunities. Recent recruiters include major IT companies and core engineering firms. Visit https://nnrg.edu.in/placements/ for details."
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

  return (
    <div className="chatbot-container">
      {showChatBubble && !isChatOpen && <div className="chatbot-bubble">👋 Hi! How can I help you today?</div>}
      <button className="chatbot-toggle" onClick={() => setIsChatOpen(!isChatOpen)} aria-label="Toggle chat">
        <div className="chat-icon-container">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="chat-icon"
          >
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
          </svg>
          <div className="blinking-light"></div>
        </div>
      </button>
      {isChatOpen && (
        <div className="chat-widget" ref={chatWidgetRef}>
          {/* Chat Header */}
          <div className="chat-header">
            <div className="header-content">
              <div className="avatar">
                <img src="C:\Users\Mohammed Abubakar\Downloads\nnrgchatbotmain111\public\images\download small.png"  className="avatar-img" />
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
                    <img src="/images/nnrg-logo-small.png" alt="NNRG" className="bot-avatar-img" />
                  </div>
                )}
                <div
                  className="message-content"
                  dangerouslySetInnerHTML={{ __html: formatMessageText(message.text) }}
                />
              </div>
            ))}

            {isThinking && (
              <div className="message bot">
                <div className="bot-avatar">
                  <img src="/images/nnrg-logo-small.png" alt="NNRG" className="bot-avatar-img" />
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
      )}
    </div>
  )
}
