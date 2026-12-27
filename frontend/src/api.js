// POST /chat takes { question } and returns the answer as plain text.
export async function askTutor(question, signal) {
  const res = await fetch('/chat', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ question }),
    signal,
  })
  if (!res.ok) {
    throw new Error(`The server returned ${res.status}. Check the Spring Boot console, and that it is running on port 8080.`)
  }
  return res.text()
}
