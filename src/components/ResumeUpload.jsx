import React, { useRef, useState } from 'react'
import { useDispatch } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { addCandidate, generateAndAttachQuestions } from '../store/candidatesSlice'
import { extractTextFromPDF, extractTextFromDocx, parseContactFields } from '../utils/resumeUtils'
import { v4 as uuidv4 } from 'uuid'

export default function ResumeUpload() {
  const fileRef = useRef()
  const [loading, setLoading] = useState(false)
  const dispatch = useDispatch()
  const navigate = useNavigate()

  async function handleFile(e) {
    const file = e.target.files?.[0]
    if (!file) return
    setLoading(true)
    try {
      let text = ''
      if (file.type === 'application/pdf' || file.name.endsWith('.pdf')) {
        text = await extractTextFromPDF(file)
      } else if (file.name.endsWith('.docx') || file.type === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document') {
        text = await extractTextFromDocx(file)
      } else {
        alert('Please upload a PDF or DOCX file')
        setLoading(false)
        return
      }
      const fields = parseContactFields(text)
      const id = uuidv4()
      const candidate = {
        id,
        name: fields.name,
        email: fields.email,
        phone: fields.phone,
        resumeText: text,
        status: 'created',
        questions: [],
        currentQuestionIndex: 0,
        createdAt: Date.now()
      }
      dispatch(addCandidate(candidate))
      // attach questions
      dispatch(generateAndAttachQuestions(id))
      navigate(`/interview/${id}`)
    } catch (err) {
      console.error(err)
      alert('Failed to parse resume (check console)')
    } finally { setLoading(false) }
  }

  return (
    <div className="container">
      <h2>Upload Resume to start interview</h2>
      <p>Supported: PDF and DOCX</p>
      <input ref={fileRef} type="file" accept=".pdf,.docx,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document" onChange={handleFile} />
      {loading && <p>Parsing resume...</p>}
    </div>
  )
}