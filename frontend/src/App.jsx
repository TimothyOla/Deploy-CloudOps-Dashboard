import { useState, useEffect } from 'react'
import axios from 'axios'
import './App.css'

const API_URL = "http://a90add39fc556494abe0d3b6c2ddeb20-450774327.us-east-1.elb.amazonaws.com"

function App() {
  const [health, setHealth] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchHealth = async () => {
      try {
        const res = await axios.get(`${API_URL}/health`)
        setHealth(res.data)
        setLoading(false)
      } catch (err) {
        setError("Failed to connect to backend API")
        setLoading(false)
      }
    }
    fetchHealth()
  }, [])

  return (
    <div className="container">
      <header>
        <h1>CloudOps Dashboard</h1>
        <p>DevOps Showcase Project</p>
      </header>

      <div className="cards">
        <div className="card">
          <h2>API Status</h2>
          {loading && <p>Loading...</p>}
          {error && <p className="error">{error}</p>}
          {health && (
            <div className="status healthy">
              <span className="dot"></span>
              Healthy
            </div>
          )}
        </div>

        <div className="card">
          <h2>Backend URL</h2>
          <p className="url">{API_URL}</p>
        </div>

        <div className="card">
          <h2>Tech Stack</h2>
          <ul>
            <li>Python + FastAPI</li>
            <li>Docker + ECR</li>
            <li>Kubernetes (EKS)</li>
            <li>Helm</li>
            <li>Terraform</li>
          </ul>
        </div>
      </div>
    </div>
  )
}

export default App