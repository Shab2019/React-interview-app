import * as pdfjsLib from 'pdfjs-dist/legacy/build/pdf'
import mammoth from 'mammoth'

export async function extractTextFromPDF(file) {
  const arrayBuffer = await file.arrayBuffer()
  const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise
  let fullText = ''
  for (let i = 1; i <= pdf.numPages; i++) {
    const page = await pdf.getPage(i)
    const content = await page.getTextContent()
    const strings = content.items.map(it => it.str)
    fullText += strings.join(' ') + '\n'
  }
  return fullText
}

export async function extractTextFromDocx(file) {
  const arrayBuffer = await file.arrayBuffer()
  const result = await mammoth.extractRawText({ arrayBuffer })
  return result.value
}

export function parseContactFields(text) {
  const email = text.match(/\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}\b/)?.[0] ?? null
  const phone = text.match(/(\+?\d{1,4}[-.\s]?)?(\d{10}|\d{3}[-.\s]\d{3}[-.\s]\d{4})/)?.[0] ?? null
  const lines = text.split(/\r?\n/).map(l => l.trim()).filter(Boolean)
  let name = null
  for (const line of lines.slice(0,6)) {
    if (/^[A-Z][a-z]+(?:\s[A-Z][a-z]+)+$/.test(line)) { name = line; break }
  }
  return { name, email, phone }
}