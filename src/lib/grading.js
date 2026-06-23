// Szöveg normalizálása rövid válaszok összevetéséhez:
// kisbetű, ékezetek megtartva, felesleges szóközök/írásjelek tűrése.
export function normalize(s) {
  return (s || '')
    .toLowerCase()
    .trim()
    .replace(/[\s]+/g, ' ')
    .replace(/[.;]+$/g, '')
}

// Rövid válasz ellenőrzése: bármelyik elfogadott formával egyezik-e
export function checkShort(input, accept) {
  const n = normalize(input)
  if (!n) return false
  return accept.some(a => normalize(a) === n)
}

// Kódfeladat checklist kiértékelése: minden check -> {label, ok}
export function evaluateCode(input, checks) {
  const code = input || ''
  return checks.map(c => {
    let ok = false
    try {
      if (typeof c.test === 'function') ok = !!c.test(code)
      else if (c.test instanceof RegExp) ok = c.test.test(code)
    } catch {
      ok = false
    }
    return { label: c.label, ok }
  })
}

// Részpont kódfeladatra: teljesített checkek arányában
export function codeScore(results, maxPoints) {
  if (!results.length) return 0
  const passed = results.filter(r => r.ok).length
  return Math.round((passed / results.length) * maxPoints * 10) / 10
}
