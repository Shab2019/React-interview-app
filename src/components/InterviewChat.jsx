import React, { useEffect, useMemo, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import { startQuestion, addAnswer, updateCandidate } from '../store/candidatesSlice'
import useQuestionTimer from '../hooks/useQuestionTimer'

function difficultyWeight(d) { return d === 'easy' ? 1 : d === 'medium' ? 2 : 3 }

export default function InterviewChat() {
  const { id } = useParams()
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const candidate = useSelector(s => s.candidates.find(c => c.id === id))
  const [answerText, setAnswerText] = useState('')
  const [localStarted, setLocalStarted] = useState(false)

  useEffect(() => {
    if (!candidate) { navigate('/') }
  }, [candidate])

  const qIndex = candidate?.currentQuestionIndex ?? 0
  const question = candidate?.questions?.[qIndex]

  useEffect(() => {
    if (question && !question.startedAt) {
      dispatch(startQuestion({ id, questionIndex: qIndex }))
      setLocalStarted(true)
      setAnswerText(question.answer || '')
    } else if (question) {
      setAnswerText(question.answer || '')
    }
  }, [question?.id])

  const remaining = useQuestionTimer({
    startedAt: question?.startedAt,
    durationSeconds: question?.duration || 60,
    onExpire: () => handleSubmit(true)
  })

  function computeFinalScore(questions) {
    const weightSum = questions.reduce((s,q) => s + difficultyWeight(q.difficulty), 0)
    const total = questions.reduce((s,q) => s + ((q.score ?? 0) * difficultyWeight(q.difficulty)), 0)
    return Math.round((total / (10 * weightSum)) * 100)
  }

  function handleSubmit(auto=false) {
    // simple heuristic scoring: length & keywords
    const text = (answerText || '').trim()
    let score = 0
    if (!text) score = 0
    else {
      score = Math.min(10, Math.round(Math.log10(Math.max(10, text.length)) * 2.5)) // rough
      // bonus for containing keywords from question
      const qWords = (question?.text || '').toLowerCase().split(/\W+/).filter(Boolean)
      const matches = qWords.filter(w => text.toLowerCase().includes(w)).length
      score = Math.min(10, score + Math.floor(matches / 6))
    }

    dispatch(addAnswer({ id, questionIndex: qIndex, answer: text, score, feedback: auto ? 'Auto-submitted' : 'Submitted' }))

    // if now completed
    const cand = { ...(candidate || {}) }
    const nextIndex = Math.min((cand.questions?.length ?? 1) - 1, (cand.currentQuestionIndex ?? 0))
    if (cand.questions && cand.currentQuestionIndex >= cand.questions.length - 1) {
      const final = computeFinalScore(cand.questions.map((qq, idx) => idx===qIndex ? { ...qq, score } : qq))
      dispatch(updateCandidate({ id, updates: { finalScore: final, status: 'completed' } }))
      navigate('/interviewer')
    }
  }

  if (!candidate) return <div className="container">Candidate not found</div>

  return (
    <div className="container">
      <h2>Interview — {candidate.name ?? 'Candidate'}</h2>
      <p><strong>Question {qIndex + 1} / {candidate.questions.length}</strong></p>
      {question ? (
        <div>
          <div className="question-card">
            <p><strong>Difficulty:</strong> {question.difficulty} &nbsp; <strong>Time left:</strong> {remaining}s</p>
            <p>{question.text}</p>
          </div>
          <textarea value={answerText} onChange={e=>setAnswerText(e.target.value)} placeholder="Type your answer here..." />
          <div style={{ marginTop:8 }}>
            <button onClick={()=>handleSubmit(false)}>Submit</button>
          </div>
        </div>
      ) : (
        <p>No question available</p>
      )}
    </div>
  )
}