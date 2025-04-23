"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"

interface ERPLoginModalProps {
  isOpen: boolean
  onClose: () => void
}

export default function ERPLoginModal({ isOpen, onClose }: ERPLoginModalProps) {
  const [rollNumber, setRollNumber] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const router = useRouter()

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    // Simple validation - password should be same as roll number
    if (!rollNumber) {
      setError("Please enter your roll number")
      return
    }

    if (!password) {
      setError("Please enter your password")
      return
    }

    if (password !== rollNumber) {
      setError("Invalid credentials. Hint: Password is same as roll number")
      return
    }

    // Successful login - redirect to student dashboard
    router.push(`/erp/dashboard?id=${rollNumber}`)
    onClose()
  }

  if (!isOpen) return null

  return (
    <div className="modal" style={{ display: "flex" }}>
      <div className="modal-content">
        <div className="modal-header">
          <h2>NNRG ERP Login</h2>
          <button className="close-modal" onClick={onClose}>
            &times;
          </button>
        </div>
        <div className="modal-body">
          {error && <div style={{ color: "#e74c3c", marginBottom: "15px", textAlign: "center" }}>{error}</div>}
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="roll-number">Roll Number</label>
              <input
                type="text"
                id="roll-number"
                placeholder="Enter your roll number"
                value={rollNumber}
                onChange={(e) => setRollNumber(e.target.value)}
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="password">Password</label>
              <input
                type="password"
                id="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
            <button type="submit" className="login-btn">
              Login
            </button>
          </form>
          <div className="login-help">
            <p>
              Forgot password? <a href="#">Click here</a>
            </p>
            <p>Note: Default password is your roll number</p>
          </div>
        </div>
      </div>
    </div>
  )
}
