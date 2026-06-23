import { modules, totalPoints } from '../content/index.js'

export default function Dashboard({ progress, onOpen, onExam, onReset }) {
  function stats(m) {
    const p = progress[m.id] || {}
    const ids = Object.keys(p)
    const total = m.exercises.length
    const done = ids.length
    const correct = ids.filter(id => p[id].correct).length
    const ratio = done ? correct / done : 0
    return { done, total, correct, ratio }
  }

  return (
    <div className="dashboard">
      <header className="hero">
        <h1>Szoftvertechnikák – Vizsgafelkészítő</h1>
        <p>Tanulj és gyakorolj azonnali visszajelzéssel. A tartalom a 2019–2025-ös vizsgák elemzéséből.</p>
        <div className="hero-actions">
          <button className="exam-btn" onClick={onExam}>🎯 Próbavizsga indítása (100p, időzítővel)</button>
        </div>
      </header>

      <h2 className="section-title">Témamodulok</h2>
      <div className="module-grid">
        {modules.map(m => {
          const s = stats(m)
          const weak = s.done >= 2 && s.ratio < 0.6
          const pct = Math.round(s.ratio * 100)
          return (
            <button key={m.id} className={`module-card ${weak ? 'weak' : ''}`} onClick={() => onOpen(m.id)}>
              <div className="mc-top">
                <span className="mc-title">{m.title}</span>
                <span className="badge">{m.points}p</span>
              </div>
              <div className="mc-short">{m.short}</div>
              <div className="progress-bar">
                <div className="progress-fill" style={{ width: `${pct}%` }} />
              </div>
              <div className="mc-stats">
                {s.done > 0
                  ? <>Megoldva: {s.done}/{s.total} · Helyes: {s.correct} ({pct}%)</>
                  : <>Még nem gyakoroltad</>}
                {weak && <span className="weak-tag">⚠ gyakorolj még</span>}
              </div>
            </button>
          )
        })}
      </div>

      <div className="footer-row">
        <span className="total">Vizsga összpont: {totalPoints}p</span>
        <button className="ghost danger" onClick={onReset}>Haladás törlése</button>
      </div>
    </div>
  )
}
