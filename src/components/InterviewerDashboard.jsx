import React from 'react'
import { useSelector } from 'react-redux'
import { Link } from 'react-router-dom'

export default function InterviewerDashboard() {
  const candidates = useSelector(s => s.candidates)

  return (
    <div className="container">
      <h2>Interviewer Dashboard</h2>
      <table style={{ width:'100%', borderCollapse:'collapse' }}>
        <thead>
          <tr>
            <th style={{ textAlign:'left', padding:8 }}>Name</th>
            <th style={{ textAlign:'left', padding:8 }}>Email</th>
            <th style={{ textAlign:'left', padding:8 }}>Status</th>
            <th style={{ textAlign:'left', padding:8 }}>Score</th>
            <th style={{ textAlign:'left', padding:8 }}>Action</th>
          </tr>
        </thead>
        <tbody>
          {candidates.map(c => (
            <tr key={c.id} style={{ borderTop:'1px solid #eee' }}>
              <td style={{ padding:8 }}>{c.name ?? '—'}</td>
              <td style={{ padding:8 }}>{c.email ?? '—'}</td>
              <td style={{ padding:8 }}>{c.status ?? '—'}</td>
              <td style={{ padding:8 }}>{c.finalScore ?? '—'}</td>
              <td style={{ padding:8 }}><Link to={`/interviewer/${c.id}`}>View</Link></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}