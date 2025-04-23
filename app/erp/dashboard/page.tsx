"use client"

import { useEffect, useState } from "react"
import { useSearchParams } from "next/navigation"
import Image from "next/image"
import Link from "next/link"
import { getStudentById, type Student } from "@/lib/mock-students"

export default function StudentDashboard() {
  const searchParams = useSearchParams()
  const studentId = searchParams.get("id")
  const [student, setStudent] = useState<Student | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (studentId) {
      const foundStudent = getStudentById(studentId)
      if (foundStudent) {
        setStudent(foundStudent)
      }
    }
    setLoading(false)
  }, [studentId])

  if (loading) {
    return (
      <div className="student-dashboard">
        <div className="container">
          <h1>Loading...</h1>
        </div>
      </div>
    )
  }

  if (!student) {
    return (
      <div className="student-dashboard">
        <div className="container">
          <h1>Student Not Found</h1>
          <p>The student ID provided was not found in our records.</p>
          <Link href="/" className="read-more" style={{ display: "inline-block", marginTop: "20px" }}>
            Return to Home
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="student-dashboard">
      <div className="container">
        <div className="dashboard-header">
          <h1 style={{ marginBottom: "20px", color: "#003366" }}>Student Academic Record</h1>
          <div className="student-info">
            <div className="student-details">
              <div>
                <div className="info-row">
                  <span className="info-label">Hall Ticket No:</span>
                  <span className="info-value">{student.id}</span>
                </div>
                <div className="info-row">
                  <span className="info-label">Student Name:</span>
                  <span className="info-value">{student.name}</span>
                </div>
                <div className="info-row">
                  <span className="info-label">Email-Id:</span>
                  <span className="info-value">{student.email}</span>
                </div>
              </div>
              <div>
                <div className="info-row">
                  <span className="info-label">Parent Name:</span>
                  <span className="info-value">{student.parentName}</span>
                </div>
                <div className="info-row">
                  <span className="info-label">Parent Contact No:</span>
                  <span className="info-value">{student.parentContact}</span>
                </div>
                <div className="info-row">
                  <span className="info-label">Communication Address:</span>
                  <span className="info-value">{student.address}</span>
                </div>
              </div>
            </div>
            <div className="student-photo">
              <Image src={student.photo || "/placeholder.svg"} alt={student.name} width={120} height={150} />
            </div>
          </div>
        </div>

        {student.semesters.map((semester) => (
          <div className="semester-card" key={`${semester.year}-${semester.semesterNumber}`}>
            <div className="semester-header">
              {semester.year} Year {semester.semesterNumber} Semester
            </div>
            <table className="grades-table">
              <thead>
                <tr>
                  <th>SUB-CODE</th>
                  <th>SUBJECT</th>
                  <th>GRADE</th>
                  <th>G-P</th>
                  <th>CREDIT</th>
                </tr>
              </thead>
              <tbody>
                {semester.subjects.map((subject) => (
                  <tr key={subject.code}>
                    <td>{subject.code}</td>
                    <td>{subject.name}</td>
                    <td>{subject.grade}</td>
                    <td>{subject.gradePoints}</td>
                    <td>{subject.credits}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="semester-footer">
              <div className="credits">CREDITS: {semester.totalCredits}</div>
              <div className="sgpa">SGPA: {semester.sgpa.toFixed(2)}</div>
            </div>
          </div>
        ))}

        <div style={{ textAlign: "center", marginTop: "30px" }}>
          <Link href="/" className="read-more">
            Return to Home
          </Link>
        </div>
      </div>
    </div>
  )
}
