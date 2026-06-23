import { useState } from 'react'
import { checkShort, evaluateCode, codeScore } from '../lib/grading.js'

// Egységes feladatkomponens mindhárom típusra. onResult(correct, scoreRatio) hívás beadáskor.
export default function Exercise({ ex, onResult }) {
  if (ex.type === 'tf') return <TrueFalse ex={ex} onResult={onResult} />
  if (ex.type === 'mc') return <MultipleChoice ex={ex} onResult={onResult} />
  if (ex.type === 'short') return <ShortAnswer ex={ex} onResult={onResult} />
  if (ex.type === 'code') return <CodeAnswer ex={ex} onResult={onResult} />
  return null
}

function Feedback({ ok, children }) {
  return (
    <div className={`feedback ${ok ? 'ok' : 'bad'}`}>
      <strong>{ok ? '✓ Helyes' : '✗ Nem pontos'}</strong>
      <div>{children}</div>
    </div>
  )
}

function TrueFalse({ ex, onResult }) {
  const [choice, setChoice] = useState(null)
  const [submitted, setSubmitted] = useState(false)
  const ok = choice === ex.answer

  function submit() {
    if (choice === null) return
    setSubmitted(true)
    onResult && onResult(ok, ok ? 1 : 0)
  }

  return (
    <div className="ex">
      <div className="prompt"><span className="pts">{ex.points}p</span> {ex.statement}</div>
      <div className="row">
        <button className={`opt ${choice===true?'sel':''} ${submitted&&ex.answer===true?'right':''}`}
                disabled={submitted} onClick={() => setChoice(true)}>IGAZ</button>
        <button className={`opt ${choice===false?'sel':''} ${submitted&&ex.answer===false?'right':''}`}
                disabled={submitted} onClick={() => setChoice(false)}>HAMIS</button>
      </div>
      {!submitted
        ? <button className="submit" disabled={choice===null} onClick={submit}>Beadás</button>
        : <Feedback ok={ok}>{ex.explain}</Feedback>}
      {!submitted && <p className="hint">Vigyázz: a vizsgán a rossz válasz -{ex.points}p!</p>}
    </div>
  )
}

function MultipleChoice({ ex, onResult }) {
  const [choice, setChoice] = useState(null)
  const [submitted, setSubmitted] = useState(false)
  const ok = choice === ex.answer

  function submit() {
    if (choice === null) return
    setSubmitted(true)
    onResult && onResult(ok, ok ? 1 : 0)
  }

  return (
    <div className="ex">
      <div className="prompt"><span className="pts">{ex.points}p</span> {ex.prompt}</div>
      <div className="col">
        {ex.options.map((o, i) => (
          <button key={i}
            className={`opt ${choice===i?'sel':''} ${submitted&&i===ex.answer?'right':''} ${submitted&&choice===i&&i!==ex.answer?'wrong':''}`}
            disabled={submitted} onClick={() => setChoice(i)}>{o}</button>
        ))}
      </div>
      {!submitted
        ? <button className="submit" disabled={choice===null} onClick={submit}>Beadás</button>
        : <Feedback ok={ok}>{ex.explain}</Feedback>}
    </div>
  )
}

function ShortAnswer({ ex, onResult }) {
  const [text, setText] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const ok = submitted && checkShort(text, ex.accept)

  function submit() {
    const correct = checkShort(text, ex.accept)
    setSubmitted(true)
    onResult && onResult(correct, correct ? 1 : 0)
  }

  return (
    <div className="ex">
      <div className="prompt"><span className="pts">{ex.points}p</span> {ex.prompt}</div>
      <input className="short" value={text} disabled={submitted}
             onChange={e => setText(e.target.value)}
             onKeyDown={e => e.key==='Enter' && !submitted && submit()}
             placeholder="Írd be a választ…" />
      {!submitted
        ? <button className="submit" disabled={!text.trim()} onClick={submit}>Beadás</button>
        : <Feedback ok={ok}>
            <div><strong>Elfogadott megoldás:</strong> <code>{ex.canonical}</code></div>
            <div>{ex.explain}</div>
          </Feedback>}
    </div>
  )
}

function CodeAnswer({ ex, onResult }) {
  const [code, setCode] = useState('')
  const [results, setResults] = useState(null)
  const [showSolution, setShowSolution] = useState(false)

  const score = results ? codeScore(results, ex.points) : 0
  const passed = results ? results.filter(r => r.ok).length : 0

  function submit() {
    const r = evaluateCode(code, ex.checks)
    setResults(r)
    const ratio = r.length ? r.filter(x => x.ok).length / r.length : 0
    onResult && onResult(ratio === 1, ratio)
  }

  return (
    <div className="ex">
      <div className="prompt"><span className="pts">{ex.points}p</span> {ex.prompt}</div>
      <textarea className="code" rows={12} value={code}
                onChange={e => setCode(e.target.value)}
                placeholder="// Írd ide a C# / XAML kódot…" spellCheck={false} />
      <div className="row">
        <button className="submit" disabled={!code.trim()} onClick={submit}>Ellenőrzés</button>
        <button className="ghost" onClick={() => setShowSolution(s => !s)}>
          {showSolution ? 'Mintamegoldás elrejtése' : 'Mintamegoldás'}
        </button>
      </div>
      {results && (
        <div className={`feedback ${passed===results.length?'ok':'partial'}`}>
          <strong>Részpont: {score} / {ex.points} ({passed}/{results.length} elem)</strong>
          <ul className="checklist">
            {results.map((r, i) => (
              <li key={i} className={r.ok ? 'ok' : 'bad'}>{r.ok ? '✓' : '✗'} {r.label}</li>
            ))}
          </ul>
        </div>
      )}
      {showSolution && (
        <pre className="solution"><code>{ex.solution}</code></pre>
      )}
    </div>
  )
}
