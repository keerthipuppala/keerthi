import { useState } from 'react'
import Markdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { PrismLight as Highlighter } from 'react-syntax-highlighter'
import java from 'react-syntax-highlighter/dist/esm/languages/prism/java'
import { oneDark } from 'react-syntax-highlighter/dist/esm/styles/prism'

Highlighter.registerLanguage('java', java)

function CodeBlock({ children }) {
  const [label, setLabel] = useState('Copy')
  const { className = '', children: text } = children.props
  const language = /language-(\w+)/.exec(className)?.[1] ?? 'text'
  const code = String(text).replace(/\n$/, '')

  async function copy() {
    try {
      await navigator.clipboard.writeText(code)
      setLabel('Copied')
    } catch {
      setLabel('Copy failed')
    }
    setTimeout(() => setLabel('Copy'), 1500)
  }

  return (
    <div className="code">
      <div className="code-bar">
        <span>{language}</span>
        <button onClick={copy}>{label}</button>
      </div>
      <Highlighter language={language} style={oneDark} customStyle={{ margin: 0, borderRadius: 0 }}>
        {code}
      </Highlighter>
    </div>
  )
}

export default function Answer({ text }) {
  return (
    <div className="answer">
      <Markdown remarkPlugins={[remarkGfm]} components={{ pre: CodeBlock }}>
        {text}
      </Markdown>
    </div>
  )
}
