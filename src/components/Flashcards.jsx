import { useState, useMemo } from 'react'

// Inline kódkiemelés (ugyanaz a logika, mint a StudyBlockban, de itt önállóan)
const TOK = /\b(List<T>|IDisposable|Dispose\(\)|IsBackground|AutoResetEvent|ManualResetEvent|ReaderWriterLock|Interlocked(?:\.\w+)?|Monitor(?:\.\w+)?|SqlDataReader|EventHandler|Action<\.\.\.>|Action|Func|Task<\w+>|Task|typeof\(?\w*\)?|GetType\(\)(?:\.\w+)?|FullName|GetFields\(\)|GetMethods\(\)|FieldInfo\[\]|Type|async|await|lock|event|delegate|using|Invoke|partial|INotifyPropertyChanged|RelayCommand)\b/g

function inline(text) {
  const out = []
  let li = 0, m, k = 0
  // backtickek
  const bt = /`([^`]+)`/g
  const segs = []
  let last = 0, bm
  while ((bm = bt.exec(text)) !== null) {
    if (bm.index > last) segs.push({ c: false, v: text.slice(last, bm.index) })
    segs.push({ c: true, v: bm[1] })
    last = bm.index + bm[0].length
  }
  if (last < text.length) segs.push({ c: false, v: text.slice(last) })
  if (!segs.length) segs.push({ c: false, v: text })

  segs.forEach(seg => {
    if (seg.c) { out.push(<code key={k++}>{seg.v}</code>); return }
    li = 0; TOK.lastIndex = 0
    while ((m = TOK.exec(seg.v)) !== null) {
      if (m.index > li) out.push(<span key={k++}>{seg.v.slice(li, m.index)}</span>)
      out.push(<code key={k++}>{m[0]}</code>)
      li = m.index + m[0].length
    }
    if (li < seg.v.length) out.push(<span key={k++}>{seg.v.slice(li)}</span>)
  })
  return out
}

function parseCard(item) {
  const raw = typeof item === 'string' ? { text: item } : item
  const text = raw.text || raw.t || ''
  const why = raw.why || null
  // verdikt: [IGAZ]/[HAMIS]
  const v = text.match(/\[(IGAZ|HAMIS)[^\]]*\]/i)
  let verdict = null, clean = text
  if (v) {
    verdict = /IGAZ/i.test(v[1]) ? true : false
    clean = text.replace(v[0], '').replace(/\s{2,}/g, ' ').trim()
  }
  // "Cím: válasz" szétbontás csak akkor, ha van érdemi válasz a kettőspont után
  const colon = clean.indexOf(':')
  let front = clean, back = ''
  if (colon > 0 && colon < 60) {
    const maybeBack = clean.slice(colon + 1).trim()
    if (maybeBack.length > 0) {
      front = clean.slice(0, colon).trim()
      back = maybeBack
    }
  }
  return { verdict, front, back, full: clean, why }
}

export default function Flashcards({ items, title }) {
  const cards = useMemo(() => items.map(parseCard), [items])
  const [i, setI] = useState(0)
  const [revealed, setRevealed] = useState(false)
  const [guess, setGuess] = useState(null) // true/false a tf kártyáknál
  // melyik kártyát "tudtad" – csak vizuális haladás
  const [known, setKnown] = useState({})

  const c = cards[i]
  const isTF = c.verdict !== null
  const total = cards.length
  const progress = Object.keys(known).length

  function next() {
    setRevealed(false); setGuess(null)
    setI(p => (p + 1) % total)
  }
  function prev() {
    setRevealed(false); setGuess(null)
    setI(p => (p - 1 + total) % total)
  }
  function answerTF(val) {
    setGuess(val); setRevealed(true)
    setKnown(k => ({ ...k, [i]: val === c.verdict }))
  }
  function reveal() {
    setRevealed(true)
    setKnown(k => ({ ...k, [i]: true }))
  }

  const correct = isTF && guess !== null && guess === c.verdict

  return (
    <div className="fc">
      <div className="fc-bar">
        <span className="fc-count">Kártya {i + 1} / {total}</span>
        <div className="fc-prog"><div className="fc-prog-fill" style={{ width: `${(progress / total) * 100}%` }} /></div>
        <span className="fc-known">{progress} átnézve</span>
      </div>

      <div className={`fc-card ${revealed ? (isTF ? (correct ? 'right' : 'wrong') : 'shown') : ''}`}>
        <div className="fc-q">
          {isTF
            ? <>Igaz vagy hamis?</>
            : <>Mi a válasz?</>}
        </div>
        <div className="fc-front">{inline(isTF ? c.full : c.front)}</div>

        {!revealed && isTF && (
          <div className="fc-actions">
            <button className="fc-tf" onClick={() => answerTF(true)}>IGAZ</button>
            <button className="fc-tf" onClick={() => answerTF(false)}>HAMIS</button>
          </div>
        )}
        {!revealed && !isTF && (
          <div className="fc-actions">
            <button className="fc-reveal" onClick={reveal}>Megnézem a választ</button>
          </div>
        )}

        {revealed && (
          <div className="fc-back">
            {isTF && (
              <div className={`fc-verdict ${correct ? 'igaz' : 'hamis'}`}>
                {correct ? '✓ Eltáltad! ' : '✗ Nem – '}A helyes válasz: <strong>{c.verdict ? 'IGAZ' : 'HAMIS'}</strong>
              </div>
            )}
            {!isTF && c.back && <div className="fc-answer">{inline(c.back)}</div>}
            {c.why
              ? <div className="fc-why">{inline(c.why)}</div>
              : (!isTF && !c.back && <div className="fc-why">{inline(c.full)}</div>)}
          </div>
        )}
      </div>

      <div className="fc-nav">
        <button className="ghost" onClick={prev}>← Előző</button>
        <button className="ghost" onClick={() => { setRevealed(false); setGuess(null) }}>Újra</button>
        <button className="submit" onClick={next}>Következő →</button>
      </div>
    </div>
  )
}
