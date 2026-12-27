import { useEffect, useRef, useState } from 'react'
import Answer from './Answer.jsx'
import { askTutor } from './api.js'


const STORE = 'java-tutor-lessons'

function loadLessons() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORE)) ?? []
    return saved.filter((l) => l.answer)
  } catch {
    return []
  }
}

export default function App() {
  const [lessons, setLessons] = useState(loadLessons)
  const [draft, setDraft] = useState('')
  const [busy, setBusy] = useState(false)
  const controller = useRef(null)
  const latest = useRef(null)

  useEffect(() => {
    try {
      localStorage.setItem(STORE, JSON.stringify(lessons))
    } catch {
      /* storage full or blocked: history just isn't saved */
    }
  }, [lessons])

  // Show the start of the newest question, not the bottom of a long answer.
  useEffect(() => {
    latest.current?.scrollIntoView({ behavior: 'smooth' })
  }, [lessons.length])

  const update = (id, patch) =>
    setLessons((all) => all.map((l) => (l.id === id ? { ...l, ...patch } : l)))

  async function run(id, question) {
    setBusy(true)
    update(id, { error: null })
    controller.current = new AbortController()
    try {
      update(id, { answer: await askTutor(question, controller.current.signal) })
    } catch (e) {
      update(id, {
        error:
          e.name === 'AbortError'
            ? 'You stopped this answer.'
            : e instanceof TypeError
              ? 'Cannot reach the server. Start Spring Boot, then try again.'
              : e.message,
      })
    } finally {
      setBusy(false)
    }
  }

  function ask(text) {
    const question = text.trim()
    if (!question || busy) return
    const id = Date.now()
    setLessons((all) => [...all, { id, question }])
    setDraft('')
    run(id, question)
  }

  function onKeyDown(e) {
    if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) {
      e.preventDefault()
      ask(draft)
    }
  }

  return (
    <div className="layout">
      <aside>
        <h1>AI Assistant</h1>
        {lessons.length > 0 && (
          <>
            <nav aria-label="Your questions">
              {lessons.map((l) => (
                <a key={l.id} href={`#q${l.id}`}>{l.question}</a>
              ))}
            </nav>
            <button className="quiet" disabled={busy} onClick={() => setLessons([])}>
              Clear history
            </button>
          </>
        )}
      </aside>

      <main>
        {lessons.length === 0 ? (
          <section className="welcome">
            <h2>How can I help you today?</h2>
            <p>Each answer comes with a  step-by-step explanation.</p>
          </section>
        ) : (
          lessons.map((l, i) => (
            <article key={l.id} id={`q${l.id}`} ref={i === lessons.length - 1 ? latest : null}>
              <h2>{l.question}</h2>
              {l.answer && <Answer text={l.answer} />}
              {!l.answer && !l.error && <p className="waiting" role="status">Writing your explanation…</p>}
              {l.error && (
                <p className="error" role="alert">
                  {l.error}{' '}
                  <button className="quiet" disabled={busy} onClick={() => run(l.id, l.question)}>Try again</button>
                </p>
              )}
            </article>
          ))
        )}

        <div className="composer">
          <textarea
            rows="2"
            value={draft}
            aria-label="Your question"
            placeholder="Ask a question"
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={onKeyDown}
          />
          {busy ? (
            <button className="send" onClick={() => controller.current.abort()}>Stop</button>
          ) : (
            <button className="send" disabled={!draft.trim()} onClick={() => ask(draft)}>Ask</button>
          )}
        </div>
      </main>
    </div>
  )
}
