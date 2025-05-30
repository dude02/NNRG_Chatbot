export interface Student {
  id: string
  name: string
  email: string
  parentName: string
  parentContact: string
  address: string
  photo: string
  semesters: Semester[]
}

export interface Semester {
  year: number
  semesterNumber: number
  subjects: Subject[]
  totalCredits: number
  sgpa: number
}

export interface Subject {
  code: string
  name: string
  grade: string
  gradePoints: number
  credits: number
}

// Mock student data
export const mockStudents: Student[] = [
  {
    id: "217Z1A05C2",
    name: "MOHAMMED AHMED",
    email: "mdahmed.0104@gmail.com",
    parentName: "MOHAMMED OMER FAROOQ",
    parentContact: "7032989635",
    address: "H.NO. 7-2-49/15/1, ASHOK COLONY, SANATH NAGAR, HYDERABAD",
    photo: "/images/student-photo.jpg",
    semesters: [
      {
        year: 1,
        semesterNumber: 1,
        subjects: [
          { code: "21MA101BS", name: "MATHEMATICS-I", grade: "B+", gradePoints: 7, credits: 4 },
          { code: "21CH102BS", name: "CHEMISTRY", grade: "B+", gradePoints: 7, credits: 4 },
          { code: "21EE103ES", name: "BASIC ELECTRICAL ENGINEERING", grade: "B", gradePoints: 6, credits: 3 },
          { code: "21ME105ES", name: "ENGINEERING WORKSHOP", grade: "A+", gradePoints: 9, credits: 2.5 },
          { code: "21EN105HS", name: "ENGLISH", grade: "A", gradePoints: 8, credits: 2 },
          { code: "21CH106BS", name: "ENGINEERING CHEMISTRY LAB", grade: "A+", gradePoints: 9, credits: 1.5 },
          {
            code: "21EN107HS",
            name: "ENGLISH LANGUAGE AND COMMUNICATION SKILLS LAB",
            grade: "O",
            gradePoints: 10,
            credits: 1,
          },
          { code: "21EE108ES", name: "BASIC ELECTRICAL ENGINEERING LAB", grade: "O", gradePoints: 10, credits: 1 },
        ],
        totalCredits: 19,
        sgpa: 7.68,
      },
      {
        year: 1,
        semesterNumber: 2,
        subjects: [
          { code: "21MA201BS", name: "MATHEMATICS-II", grade: "A+", gradePoints: 9, credits: 4 },
          { code: "21AP202BS", name: "APPLIED PHYSICS", grade: "B", gradePoints: 6, credits: 4 },
          { code: "21CS203ES", name: "PROGRAMMING FOR PROBLEM SOLVING", grade: "C", gradePoints: 5, credits: 4 },
          { code: "21ME204ES", name: "ENGINEERING GRAPHICS", grade: "A", gradePoints: 8, credits: 3 },
          { code: "21AP205BS", name: "APPLIED PHYSICS LAB", grade: "A+", gradePoints: 9, credits: 1.5 },
          { code: "21CS206ES", name: "PROGRAMMING FOR PROBLEM SOLVING LAB", grade: "O", gradePoints: 10, credits: 1.5 },
          { code: "21MC209ES", name: "ENVIRONMENTAL SCIENCE", grade: "PASS", gradePoints: 0, credits: 0 },
        ],
        totalCredits: 18,
        sgpa: 7.36,
      },
      {
        year: 2,
        semesterNumber: 1,
        subjects: [
          { code: "21CS301ES", name: "ANALOG AND DIGITAL ELECTRONICS", grade: "B+", gradePoints: 7, credits: 3 },
          { code: "21CS302PC", name: "DATA STRUCTURES", grade: "B", gradePoints: 6, credits: 4 },
          { code: "21CS303PC", name: "COMPUTER ORIENTED STATISTICAL METHODS", grade: "C", gradePoints: 5, credits: 4 },
          { code: "21CS304PC", name: "OBJECT ORIENTED PROGRAMMING", grade: "A", gradePoints: 8, credits: 3 },
          { code: "21CS305PC", name: "DATABASE MANAGEMENT SYSTEMS", grade: "B+", gradePoints: 7, credits: 3 },
          { code: "21CS306PC", name: "DATA STRUCTURES LAB", grade: "A+", gradePoints: 9, credits: 1.5 },
          { code: "21CS307PC", name: "IT WORKSHOP", grade: "O", gradePoints: 10, credits: 1.5 },
          { code: "21CS308PC", name: "DATABASE MANAGEMENT SYSTEMS LAB", grade: "A", gradePoints: 8, credits: 1.5 },
        ],
        totalCredits: 21.5,
        sgpa: 7.23,
      },
      {
        year: 2,
        semesterNumber: 2,
        subjects: [
          { code: "21CS401PC", name: "DISCRETE MATHEMATICS", grade: "C", gradePoints: 5, credits: 3 },
          {
            code: "21SM402MS",
            name: "BUSINESS ECONOMICS & FINANCIAL ANALYSIS",
            grade: "B+",
            gradePoints: 7,
            credits: 3,
          },
          { code: "21CS403PC", name: "OPERATING SYSTEMS", grade: "B", gradePoints: 6, credits: 3 },
          { code: "21CS404PC", name: "DESIGN AND ANALYSIS OF ALGORITHMS", grade: "A", gradePoints: 8, credits: 3 },
          { code: "21CS405PC", name: "COMPUTER ORGANIZATION", grade: "B+", gradePoints: 7, credits: 3 },
          { code: "21CS406PC", name: "OPERATING SYSTEMS LAB", grade: "A+", gradePoints: 9, credits: 1.5 },
          {
            code: "21CS407PC",
            name: "DESIGN AND ANALYSIS OF ALGORITHMS LAB",
            grade: "O",
            gradePoints: 10,
            credits: 1.5,
          },
          { code: "21CS408PC", name: "OBJECT ORIENTED PROGRAMMING LAB", grade: "A", gradePoints: 8, credits: 1.5 },
        ],
        totalCredits: 19.5,
        sgpa: 7.41,
      },
    ],
  },
  {
    id: "217Z1A05C3",
    name: "MOhammed Tauseef Ahmed",
    email: "syedraheem@gmail.com",
    parentName: "SYED KAREEM",
    parentContact: "9876543210",
    address: "H.NO. 8-3-52/12, BANJARA HILLS, HYDERABAD",
    photo: "/images/student-photo.jpg",
    semesters: [
      {
        year: 1,
        semesterNumber: 1,
        subjects: [
          { code: "21MA101BS", name: "MATHEMATICS-I", grade: "A", gradePoints: 8, credits: 4 },
          { code: "21CH102BS", name: "CHEMISTRY", grade: "B", gradePoints: 6, credits: 4 },
          { code: "21EE103ES", name: "BASIC ELECTRICAL ENGINEERING", grade: "B+", gradePoints: 7, credits: 3 },
          { code: "21ME105ES", name: "ENGINEERING WORKSHOP", grade: "A", gradePoints: 8, credits: 2.5 },
          { code: "21EN105HS", name: "ENGLISH", grade: "A+", gradePoints: 9, credits: 2 },
          { code: "21CH106BS", name: "ENGINEERING CHEMISTRY LAB", grade: "A", gradePoints: 8, credits: 1.5 },
          {
            code: "21EN107HS",
            name: "ENGLISH LANGUAGE AND COMMUNICATION SKILLS LAB",
            grade: "O",
            gradePoints: 10,
            credits: 1,
          },
          { code: "21EE108ES", name: "BASIC ELECTRICAL ENGINEERING LAB", grade: "A+", gradePoints: 9, credits: 1 },
        ],
        totalCredits: 19,
        sgpa: 7.82,
      },
      {
        year: 1,
        semesterNumber: 2,
        subjects: [
          { code: "21MA201BS", name: "MATHEMATICS-II", grade: "A", gradePoints: 8, credits: 4 },
          { code: "21AP202BS", name: "APPLIED PHYSICS", grade: "B+", gradePoints: 7, credits: 4 },
          { code: "21CS203ES", name: "PROGRAMMING FOR PROBLEM SOLVING", grade: "B", gradePoints: 6, credits: 4 },
          { code: "21ME204ES", name: "ENGINEERING GRAPHICS", grade: "A+", gradePoints: 9, credits: 3 },
          { code: "21AP205BS", name: "APPLIED PHYSICS LAB", grade: "A", gradePoints: 8, credits: 1.5 },
          { code: "21CS206ES", name: "PROGRAMMING FOR PROBLEM SOLVING LAB", grade: "O", gradePoints: 10, credits: 1.5 },
          { code: "21MC209ES", name: "ENVIRONMENTAL SCIENCE", grade: "PASS", gradePoints: 0, credits: 0 },
        ],
        totalCredits: 18,
        sgpa: 7.64,
      },
    ],
  },
  {
    id: "217Z1A05C4",
    name: "PRIYA SHARMA",
    email: "priya.sharma@gmail.com",
    parentName: "RAJESH SHARMA",
    parentContact: "8765432109",
    address: "H.NO. 9-4-56/7, AMEERPET, HYDERABAD",
    photo: "/images/student-photo.jpg",
    semesters: [
      {
        year: 1,
        semesterNumber: 1,
        subjects: [
          { code: "21MA101BS", name: "MATHEMATICS-I", grade: "O", gradePoints: 10, credits: 4 },
          { code: "21CH102BS", name: "CHEMISTRY", grade: "A+", gradePoints: 9, credits: 4 },
          { code: "21EE103ES", name: "BASIC ELECTRICAL ENGINEERING", grade: "A", gradePoints: 8, credits: 3 },
          { code: "21ME105ES", name: "ENGINEERING WORKSHOP", grade: "A+", gradePoints: 9, credits: 2.5 },
          { code: "21EN105HS", name: "ENGLISH", grade: "A+", gradePoints: 9, credits: 2 },
          { code: "21CH106BS", name: "ENGINEERING CHEMISTRY LAB", grade: "O", gradePoints: 10, credits: 1.5 },
          {
            code: "21EN107HS",
            name: "ENGLISH LANGUAGE AND COMMUNICATION SKILLS LAB",
            grade: "O",
            gradePoints: 10,
            credits: 1,
          },
          { code: "21EE108ES", name: "BASIC ELECTRICAL ENGINEERING LAB", grade: "O", gradePoints: 10, credits: 1 },
        ],
        totalCredits: 19,
        sgpa: 9.34,
      },
    ],
  },
 {
    id: "217Z1A05C6",
    name: "Ram Harshith",
    email: "mummadiramharshith@gmail.com",
    parentName: "Tirumala Raya Chowdaray",
    parentContact: "7032989635",
    address: "H.NO. 7-2-49/15/1, ASHOK COLONY, SANATH NAGAR, Karimnagar",
    photo: "/images/student-photo.jpg",
    semesters: [
      {
        year: 1,
        semesterNumber: 1,
        subjects: [
          { code: "21MA101BS", name: "MATHEMATICS-I", grade: "B+", gradePoints: 7, credits: 4 },
          { code: "21CH102BS", name: "CHEMISTRY", grade: "B+", gradePoints: 7, credits: 4 },
          { code: "21EE103ES", name: "BASIC ELECTRICAL ENGINEERING", grade: "B", gradePoints: 6, credits: 3 },
          { code: "21ME105ES", name: "ENGINEERING WORKSHOP", grade: "A+", gradePoints: 9, credits: 2.5 },
          { code: "21EN105HS", name: "ENGLISH", grade: "A", gradePoints: 8, credits: 2 },
          { code: "21CH106BS", name: "ENGINEERING CHEMISTRY LAB", grade: "A+", gradePoints: 9, credits: 1.5 },
          {
            code: "21EN107HS",
            name: "ENGLISH LANGUAGE AND COMMUNICATION SKILLS LAB",
            grade: "O",
            gradePoints: 10,
            credits: 1,
          },
          { code: "21EE108ES", name: "BASIC ELECTRICAL ENGINEERING LAB", grade: "O", gradePoints: 10, credits: 1 },
        ],
        totalCredits: 19,
        sgpa: 7.68,
      },
      {
        year: 1,
        semesterNumber: 2,
        subjects: [
          { code: "21MA201BS", name: "MATHEMATICS-II", grade: "A+", gradePoints: 9, credits: 4 },
          { code: "21AP202BS", name: "APPLIED PHYSICS", grade: "B", gradePoints: 6, credits: 4 },
          { code: "21CS203ES", name: "PROGRAMMING FOR PROBLEM SOLVING", grade: "C", gradePoints: 5, credits: 4 },
          { code: "21ME204ES", name: "ENGINEERING GRAPHICS", grade: "A", gradePoints: 8, credits: 3 },
          { code: "21AP205BS", name: "APPLIED PHYSICS LAB", grade: "A+", gradePoints: 9, credits: 1.5 },
          { code: "21CS206ES", name: "PROGRAMMING FOR PROBLEM SOLVING LAB", grade: "O", gradePoints: 10, credits: 1.5 },
          { code: "21MC209ES", name: "ENVIRONMENTAL SCIENCE", grade: "PASS", gradePoints: 0, credits: 0 },
        ],
        totalCredits: 18,
        sgpa: 7.36,
      },
      {
        year: 2,
        semesterNumber: 1,
        subjects: [
          { code: "21CS301ES", name: "ANALOG AND DIGITAL ELECTRONICS", grade: "B+", gradePoints: 7, credits: 3 },
          { code: "21CS302PC", name: "DATA STRUCTURES", grade: "B", gradePoints: 6, credits: 4 },
          { code: "21CS303PC", name: "COMPUTER ORIENTED STATISTICAL METHODS", grade: "C", gradePoints: 5, credits: 4 },
          { code: "21CS304PC", name: "OBJECT ORIENTED PROGRAMMING", grade: "A", gradePoints: 8, credits: 3 },
          { code: "21CS305PC", name: "DATABASE MANAGEMENT SYSTEMS", grade: "B+", gradePoints: 7, credits: 3 },
          { code: "21CS306PC", name: "DATA STRUCTURES LAB", grade: "A+", gradePoints: 9, credits: 1.5 },
          { code: "21CS307PC", name: "IT WORKSHOP", grade: "O", gradePoints: 10, credits: 1.5 },
          { code: "21CS308PC", name: "DATABASE MANAGEMENT SYSTEMS LAB", grade: "A", gradePoints: 8, credits: 1.5 },
        ],
        totalCredits: 21.5,
        sgpa: 7.23,
      },
      {
        year: 2,
        semesterNumber: 2,
        subjects: [
          { code: "21CS401PC", name: "DISCRETE MATHEMATICS", grade: "C", gradePoints: 5, credits: 3 },
          {
            code: "21SM402MS",
            name: "BUSINESS ECONOMICS & FINANCIAL ANALYSIS",
            grade: "B+",
            gradePoints: 7,
            credits: 3,
          },
          { code: "21CS403PC", name: "OPERATING SYSTEMS", grade: "B", gradePoints: 6, credits: 3 },
          { code: "21CS404PC", name: "DESIGN AND ANALYSIS OF ALGORITHMS", grade: "A", gradePoints: 8, credits: 3 },
          { code: "21CS405PC", name: "COMPUTER ORGANIZATION", grade: "B+", gradePoints: 7, credits: 3 },
          { code: "21CS406PC", name: "OPERATING SYSTEMS LAB", grade: "A+", gradePoints: 9, credits: 1.5 },
          {
            code: "21CS407PC",
            name: "DESIGN AND ANALYSIS OF ALGORITHMS LAB",
            grade: "O",
            gradePoints: 10,
            credits: 1.5,
          },
          { code: "21CS408PC", name: "OBJECT ORIENTED PROGRAMMING LAB", grade: "A", gradePoints: 8, credits: 1.5 },
        ],
        totalCredits: 19.5,
        sgpa: 7.41,
      },
    ],
  },

   {
    id: "217Z1A05C5",
    name: "Lakshmi Durga Suharsha",
    email: "suhaa002h@gmail.com",
    parentName: "Anirud Reddy",
    parentContact: "7032989635",
    address: "H.NO. 7-2-49/15/1, ASHOK COLONY, SANATH NAGAR, Karimnagar",
    photo: "/images/student-photo.jpg",
    semesters: [
      {
        year: 1,
        semesterNumber: 1,
        subjects: [
          { code: "21MA101BS", name: "MATHEMATICS-I", grade: "B+", gradePoints: 7, credits: 4 },
          { code: "21CH102BS", name: "CHEMISTRY", grade: "B+", gradePoints: 7, credits: 4 },
          { code: "21EE103ES", name: "BASIC ELECTRICAL ENGINEERING", grade: "B", gradePoints: 6, credits: 3 },
          { code: "21ME105ES", name: "ENGINEERING WORKSHOP", grade: "A+", gradePoints: 9, credits: 2.5 },
          { code: "21EN105HS", name: "ENGLISH", grade: "A", gradePoints: 8, credits: 2 },
          { code: "21CH106BS", name: "ENGINEERING CHEMISTRY LAB", grade: "A+", gradePoints: 9, credits: 1.5 },
          {
            code: "21EN107HS",
            name: "ENGLISH LANGUAGE AND COMMUNICATION SKILLS LAB",
            grade: "O",
            gradePoints: 10,
            credits: 1,
          },
          { code: "21EE108ES", name: "BASIC ELECTRICAL ENGINEERING LAB", grade: "O", gradePoints: 10, credits: 1 },
        ],
        totalCredits: 19,
        sgpa: 7.68,
      },
      {
        year: 1,
        semesterNumber: 2,
        subjects: [
          { code: "21MA201BS", name: "MATHEMATICS-II", grade: "A+", gradePoints: 9, credits: 4 },
          { code: "21AP202BS", name: "APPLIED PHYSICS", grade: "B", gradePoints: 6, credits: 4 },
          { code: "21CS203ES", name: "PROGRAMMING FOR PROBLEM SOLVING", grade: "C", gradePoints: 5, credits: 4 },
          { code: "21ME204ES", name: "ENGINEERING GRAPHICS", grade: "A", gradePoints: 8, credits: 3 },
          { code: "21AP205BS", name: "APPLIED PHYSICS LAB", grade: "A+", gradePoints: 9, credits: 1.5 },
          { code: "21CS206ES", name: "PROGRAMMING FOR PROBLEM SOLVING LAB", grade: "O", gradePoints: 10, credits: 1.5 },
          { code: "21MC209ES", name: "ENVIRONMENTAL SCIENCE", grade: "PASS", gradePoints: 0, credits: 0 },
        ],
        totalCredits: 18,
        sgpa: 7.36,
      },
      {
        year: 2,
        semesterNumber: 1,
        subjects: [
          { code: "21CS301ES", name: "ANALOG AND DIGITAL ELECTRONICS", grade: "B+", gradePoints: 7, credits: 3 },
          { code: "21CS302PC", name: "DATA STRUCTURES", grade: "B", gradePoints: 6, credits: 4 },
          { code: "21CS303PC", name: "COMPUTER ORIENTED STATISTICAL METHODS", grade: "C", gradePoints: 5, credits: 4 },
          { code: "21CS304PC", name: "OBJECT ORIENTED PROGRAMMING", grade: "A", gradePoints: 8, credits: 3 },
          { code: "21CS305PC", name: "DATABASE MANAGEMENT SYSTEMS", grade: "B+", gradePoints: 7, credits: 3 },
          { code: "21CS306PC", name: "DATA STRUCTURES LAB", grade: "A+", gradePoints: 9, credits: 1.5 },
          { code: "21CS307PC", name: "IT WORKSHOP", grade: "O", gradePoints: 10, credits: 1.5 },
          { code: "21CS308PC", name: "DATABASE MANAGEMENT SYSTEMS LAB", grade: "A", gradePoints: 8, credits: 1.5 },
        ],
        totalCredits: 21.5,
        sgpa: 7.23,
      },
      {
        year: 2,
        semesterNumber: 2,
        subjects: [
          { code: "21CS401PC", name: "DISCRETE MATHEMATICS", grade: "C", gradePoints: 5, credits: 3 },
          {
            code: "21SM402MS",
            name: "BUSINESS ECONOMICS & FINANCIAL ANALYSIS",
            grade: "B+",
            gradePoints: 7,
            credits: 3,
          },
          { code: "21CS403PC", name: "OPERATING SYSTEMS", grade: "B", gradePoints: 6, credits: 3 },
          { code: "21CS404PC", name: "DESIGN AND ANALYSIS OF ALGORITHMS", grade: "A", gradePoints: 8, credits: 3 },
          { code: "21CS405PC", name: "COMPUTER ORGANIZATION", grade: "B+", gradePoints: 7, credits: 3 },
          { code: "21CS406PC", name: "OPERATING SYSTEMS LAB", grade: "A+", gradePoints: 9, credits: 1.5 },
          {
            code: "21CS407PC",
            name: "DESIGN AND ANALYSIS OF ALGORITHMS LAB",
            grade: "O",
            gradePoints: 10,
            credits: 1.5,
          },
          { code: "21CS408PC", name: "OBJECT ORIENTED PROGRAMMING LAB", grade: "A", gradePoints: 8, credits: 1.5 },
        ],
        totalCredits: 19.5,
        sgpa: 7.41,
      },
    ],
  },

  
]

// Function to get student by ID
export function getStudentById(id: string): Student | undefined {
  return mockStudents.find((student) => student.id === id)
}
