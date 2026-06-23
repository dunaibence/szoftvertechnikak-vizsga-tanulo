import { useState, useMemo } from 'react'
import StudyBlock from './StudyBlock.jsx'
import Exercise from './Exercise.jsx'
import Flashcards from './Flashcards.jsx'

function slugify(text) {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

export default function ModuleView({ module, onResult, onBack }) {
  const [phase, setPhase] = useState('study') // 'study' | 'cards' | 'practice'

  // Flashcardok: a tanulási tény-listák összes eleme (active recall)
  const cardItems = useMemo(
    () => module.study.filter(b => b.type === 'list').flatMap(b => b.items),
    [module]
  )

  const studyHeadings = useMemo(
    () => module.study
      .map((block, index) => block.type === 'h'
        ? { id: `${module.id}-${slugify(block.text || `section-${index}`)}-${index}`, text: block.text, index }
        : null)
      .filter(Boolean),
    [module]
  )

  function jumpTo(anchorId) {
    const el = document.getElementById(anchorId)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <div className="module-view">
      <div className="module-head">
        <button className="ghost" onClick={onBack}>← Vissza</button>
        <h2>{module.title} <span className="badge">{module.points}p</span></h2>
        <div className="tabs">
          <button className={phase==='study'?'active':''} onClick={() => setPhase('study')}>📖 Tanulás</button>
          {cardItems.length > 0 &&
            <button className={phase==='cards'?'active':''} onClick={() => setPhase('cards')}>🃏 Kártyák</button>}
          <button className={phase==='practice'?'active':''} onClick={() => setPhase('practice')}>📝 Gyakorlás</button>
        </div>
      </div>

      <p className="intro">{module.intro}</p>

      {phase === 'study' && (
        <div className="study">
          {studyHeadings.length > 0 && (
            <div className="study-quicknav">
              <div>
                <strong>Gyors ugrás</strong>
                <p>Navigálj a fontos részekhez, hogy könnyebb legyen átlátni a hosszabb jegyzeteket.</p>
              </div>
              <div className="study-quicknav-links">
                {studyHeadings.map(h => (
                  <button key={h.id} className="quicknav-chip" onClick={() => jumpTo(h.id)}>
                    {h.text}
                  </button>
                ))}
              </div>
            </div>
          )}

          {module.study.map((b, i) => {
            const heading = b.type === 'h'
              ? studyHeadings.find(h => h.index === i)
              : null

            return <StudyBlock key={i} block={b} anchorId={heading?.id} />
          })}

          <div className="phase-nav">
            {cardItems.length > 0 &&
              <button className="submit big" onClick={() => setPhase('cards')}>🃏 Tanuld kártyákkal →</button>}
            <button className="submit big" onClick={() => setPhase('practice')}>📝 Gyakorlásra →</button>
          </div>
        </div>
      )}

      {phase === 'cards' && (
        <Flashcards items={cardItems} />
      )}

      {phase === 'practice' && (
        <div className="practice">
          {module.exercises.map(ex => (
            <Exercise key={ex.id} ex={ex}
              onResult={(correct, ratio) => onResult(module.id, ex.id, correct, ratio)} />
          ))}
        </div>
      )}
    </div>
  )
}
