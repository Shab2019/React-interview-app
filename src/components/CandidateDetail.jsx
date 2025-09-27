import React from 'react'
import { useParams, Link } from 'react-router-dom'
import { useSelector } from 'react-redux'

export default function CandidateDetail() {
  const { id } = useParams()
  const cand = useSelector(s => s.candidates.find(c => c.id === id))
  if (!cand) return <div className="container">Candidate not found — <Link to="/interviewer">Back</Link></div>

  return (
    <div className="container">
      <h2>{cand.name ?? 'Candidate'}</h2>
      <p><strong>Email:</strong> {cand.email ?? '—'}</p>
      <p><strong>Phone:</strong> {cand.phone ?? '—'}</p>
      <h3>Questions & Answers</h3>
      {cand.questions.map((q, idx) => (
        <div key={q.id} style={{ marginBottom:12 }}>
          <div className="question-card">
            <p><strong>Q{idx+1} ({q.difficulty})</strong></p>
            <p>{q.text}</p>
            <p><strong>Answer:</strong></p>
            <pre style={{ whiteSpace:'pre-wrap' }}>{q.answer || '—'}</pre>
            <p><strong>Score:</strong> {q.score ?? '—'}</p>
            <p><strong>Feedback:</strong> {q.feedback ?? '—'}</p>
          </div>
        </div>
      ))}

      <h3>Resume Extract (first 800 chars)</h3>
      <pre style={{ whiteSpace:'pre-wrap' }}>{(cand.resumeText || '').slice(0,800)}</pre>

      <p><Link to="/interviewer">Back to dashboard</Link></p>
    </div>
  )
}