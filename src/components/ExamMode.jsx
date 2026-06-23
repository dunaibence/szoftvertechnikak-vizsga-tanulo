import { useState, useEffect, useMemo } from 'react'
import { modules, totalPoints } from '../content/index.js'
import Exercise from './Exercise.jsx'

const EXAM_MINUTES = 90

function shuffle(arr) {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

// Vizsga-szerkezet szerinti feladatsor: minden modulból a saját feladatai, modulonként keverve.
function buildExam() {
  return modules.flatMap(m =>
    shuffle(m.exercises).map(ex => ({ ...ex, moduleId: m.id, moduleTitle: m.title, max: ex.points }))
  )
}

export default function ExamMode({ onBack }) {
  const exam = useMemo(buildExam, [])
  const [scores, setScores] = useState({}) // exId -> {ratio, max, moduleId}
  const [finished, setFinished] = useState(false)
  const [secondsLeft, setSecondsLeft] = useState(EXAM_MINUTES * 60)

  useEffect(() => {
    if (finished) return
    if (secondsLeft <= 0) { setFinished(true); return }
    const t = setInterval(() => setSecondsLeft(s => s - 1), 1000)
    return () => clearInterval(t)
  }, [secondsLeft, finished])

  const mm = String(Math.floor(secondsLeft / 60)).padStart(2, '0')
  const ss = String(secondsLeft % 60).padStart(2, '0')

  function record(exId, moduleId, max, ratio) {
    setScores(prev => ({ ...prev, [exId]: { ratio, max, moduleId } }))
  }

  const earned = Object.values(scores).reduce((s, v) => s + v.ratio * v.max, 0)
  const answered = Object.keys(scores).length

  // modulonkénti bontás az eredményhez
  const byModule = modules.map(m => {
    const exs = exam.filter(e => e.moduleId === m.id)
    const got = exs.reduce((s, e) => s + (scores[e.id] ? scores[e.id].ratio * e.points : 0), 0)
    return { id: m.id, title: m.title, got: Math.round(got * 10) / 10, max: m.points }
  })

  return (
    <div className="exam">
      <div className="exam-head">
        <button className="ghost" onClick={onBack}>← Kilépés</button>
        <h2>Próbavizsga</h2>
        <div className={`timer ${secondsLeft < 300 ? 'low' : ''}`}>⏱ {mm}:{ss}</div>
        <div className="exam-progress">Megválaszolt: {answered}/{exam.length}</div>
        {!finished && <button className="submit" onClick={() => setFinished(true)}>Beadás / Kiértékelés</button>}
      </div>

      {finished && (
        <div className="result-card">
          <h3>Eredmény: {Math.round(earned * 10) / 10} / {totalPoints} pont</h3>
          <ul className="result-list">
            {byModule.map(m => (
              <li key={m.id}>
                <span>{m.title}</span>
                <span className="rscore">{m.got} / {m.max}</span>
              </li>
            ))}
          </ul>
          <p className="hint">Tipp: a gyenge modulokat nézd át újra a Tanulás fülön.</p>
        </div>
      )}

      <div className="exam-body">
        {exam.map(ex => (
          <div key={ex.id} className="exam-item">
            <div className="exam-tag">{ex.moduleTitle}</div>
            <Exercise ex={ex}
              onResult={(correct, ratio) => record(ex.id, ex.moduleId, ex.points, ratio)} />
          </div>
        ))}
      </div>
    </div>
  )
}
