// Inline kódkiemelés: `backtick` és gyakori C#/.NET tokenek monospace-be.
const CODE_TOKENS = /\b(List<T>|IDisposable|Dispose\(\)|IsBackground|AutoResetEvent|ManualResetEvent|ReaderWriterLock|Interlocked(?:\.\w+)?|Monitor(?:\.\w+)?|SqlDataReader|EventHandler|Action<\.\.\.>|Action|Func|Task<\w+>|Task|typeof\(?\w*\)?|GetType\(\)(?:\.\w+)?|FullName|GetFields\(\)|GetMethods\(\)|FieldInfo\[\]|Type|async|await|lock|event|delegate|using|Invoke|\?\.Invoke|partial|INotifyPropertyChanged|ObservableProperty|RelayCommand|Command|Width="[^"]*"|Height="[^"]*"|Margin|Auto|Stretch|Push|Pop|Count|Set\(\)|WaitOne\(\)|Join\(\))\b/g

function renderInline(text) {
  // 1) backtickek
  const parts = []
  let rest = text
  const backtick = /`([^`]+)`/g
  let last = 0, m
  let buf = []
  while ((m = backtick.exec(text)) !== null) {
    if (m.index > last) buf.push({ t: 'txt', v: text.slice(last, m.index) })
    buf.push({ t: 'code', v: m[1] })
    last = m.index + m[0].length
  }
  if (last < text.length) buf.push({ t: 'txt', v: text.slice(last) })
  if (!buf.length) buf = [{ t: 'txt', v: text }]

  // 2) tokenek a sima szövegrészekben
  const out = []
  let k = 0
  buf.forEach(seg => {
    if (seg.t === 'code') { out.push(<code key={k++}>{seg.v}</code>); return }
    let li = 0, tm
    CODE_TOKENS.lastIndex = 0
    while ((tm = CODE_TOKENS.exec(seg.v)) !== null) {
      if (tm.index > li) out.push(<span key={k++}>{seg.v.slice(li, tm.index)}</span>)
      out.push(<code key={k++}>{tm[0]}</code>)
      li = tm.index + tm[0].length
    }
    if (li < seg.v.length) out.push(<span key={k++}>{seg.v.slice(li)}</span>)
  })
  return out
}

// Verdikt kinyerése: [IGAZ] / [HAMIS], vagy "... [IGAZ]" a végén.
function extractVerdict(text) {
  const v = text.match(/\[(IGAZ|HAMIS)[^\]]*\]/i)
  if (v) {
    const verdict = /IGAZ/i.test(v[1]) ? 'IGAZ' : 'HAMIS'
    const clean = text.replace(v[0], '').replace(/\s{2,}/g, ' ').trim()
    return { verdict, clean }
  }
  return { verdict: null, clean: text }
}

function FactCard({ text, why }) {
  const { verdict, clean } = extractVerdict(text)
  // "Cím: leírás" formátum kiemelése
  const colon = clean.indexOf(':')
  let head = null, body = clean
  if (colon > 0 && colon < 28) {
    head = clean.slice(0, colon)
    body = clean.slice(colon + 1).trim()
  }
  return (
    <div className={`fact ${verdict ? verdict.toLowerCase() : ''}`}>
      {verdict && <span className={`verdict ${verdict.toLowerCase()}`}>{verdict}</span>}
      <div className="fact-text">
        <div>{head && <strong className="fact-head">{head}:</strong>} {renderInline(body)}</div>
        {why && (
          <details className="why">
            <summary>Miért?</summary>
            <div className="why-body">{renderInline(why)}</div>
          </details>
        )}
      </div>
    </div>
  )
}

// list item lehet sima string vagy { text/t, why }
function normItem(it) {
  if (typeof it === 'string') return { text: it, why: null }
  return { text: it.text || it.t || '', why: it.why || null }
}

function ChecklistCard({ item }) {
  return (
    <div className="check-card">
      <div className="check-step">{item.step || '✓'}</div>
      <div className="check-body">
        <div className="check-title">{item.title}</div>
        {item.text && <div className="check-text">{renderInline(item.text)}</div>}
      </div>
    </div>
  )
}

function PatternCard({ item }) {
  return (
    <article className="pattern-card">
      <div className="pattern-card-top">
        <h4>{item.name}</h4>
        {item.tag && <span className="pattern-tag">{item.tag}</span>}
      </div>
      {item.summary && <p className="pattern-summary">{renderInline(item.summary)}</p>}
      <ul className="pattern-points">
        {item.clue && <li><strong>Kulcsszó:</strong> {renderInline(item.clue)}</li>}
        {item.roles && <li><strong>Szerepek:</strong> {renderInline(item.roles)}</li>}
        {item.exam && <li><strong>Vizsgán írd le:</strong> {renderInline(item.exam)}</li>}
      </ul>
    </article>
  )
}

export default function StudyBlock({ block, anchorId }) {
  switch (block.type) {
    case 'h':
      return <h3 id={anchorId} className="study-h">{block.text}</h3>
    case 'note':
      return <div className="note">💡 {renderInline(block.text)}</div>
    case 'warn':
      return <div className="warn">⚠️ {block.text}</div>
    case 'checklist':
      return (
        <div className="check-grid">
          {block.items.map((item, i) => <ChecklistCard key={i} item={item} />)}
        </div>
      )
    case 'pattern-grid':
      return (
        <div className="pattern-grid">
          {block.items.map((item, i) => <PatternCard key={i} item={item} />)}
        </div>
      )
    case 'list':
      return (
        <div className="fact-list">
          {block.items.map((it, i) => {
            const n = normItem(it)
            return <FactCard key={i} text={n.text} why={n.why} />
          })}
        </div>
      )
    case 'code':
      return (
        <div className="code-wrap">
          {block.title && <div className="code-title">{block.title}</div>}
          {block.lead && <p className="code-lead">{renderInline(block.lead)}</p>}
          {block.lang && <span className="code-lang">{block.lang}</span>}
          <pre className="code-block"><code>{block.text}</code></pre>
          {block.explain?.length > 0 && (
            <div className="code-explain">
              <strong>Mit figyelj a kódban?</strong>
              <ul>
                {block.explain.map((item, i) => <li key={i}>{renderInline(item)}</li>)}
              </ul>
            </div>
          )}
          {block.tip && <div className="code-tip">📝 {renderInline(block.tip)}</div>}
        </div>
      )
    default:
      return <p className="study-p">{renderInline(block.text)}</p>
  }
}
