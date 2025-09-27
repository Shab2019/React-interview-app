import React from 'react'
import { Routes, Route } from 'react-router-dom'
import ResumeUpload from '../components/ResumeUpload'
import InterviewChat from '../components/InterviewChat'


// This route grouping is for the Interviewee side of the app.
// It keeps the candidate flow (resume upload → interview) isolated.


export default function IntervieweeRoutes() {
return (
<Routes>
<Route path="/" element={<ResumeUpload />} />
<Route path="/interview/:id" element={<InterviewChat />} />
</Routes>
)
}