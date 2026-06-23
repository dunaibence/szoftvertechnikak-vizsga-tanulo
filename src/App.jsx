import { useState } from 'react'
import { modules } from './content/index.js'
import { useLocalStorage } from './lib/useLocalStorage.js'
import Dashboard from './components/Dashboard.jsx'
import ModuleView from './components/ModuleView.jsx'
import ExamMode from './components/ExamMode.jsx'

export default function App() {
  // view: {kind:'dashboard'} | {kind:'module', id} | {kind:'exam'}
  const [view, setView] = useState({ kind: 'dashboard' })
  // progress: { moduleId: { exId: {correct, ratio} } }
  const [progress, setProgress] = useLocalStorage('sznikak-progress-v1', {})

  function recordResult(moduleId, exId, correct, ratio) {
    setProgress(prev => ({
      ...prev,
      [moduleId]: { ...(prev[moduleId] || {}), [exId]: { correct, ratio } },
    }))
  }

  function resetProgress() {
    if (confirm('Biztosan törlöd az összes haladást?')) setProgress({})
  }

  if (view.kind === 'exam') {
    return <ExamMode onBack={() => setView({ kind: 'dashboard' })} />
  }

  if (view.kind === 'module') {
    const module = modules.find(m => m.id === view.id)
    return (
      <ModuleView
        module={module}
        onResult={recordResult}
        onBack={() => setView({ kind: 'dashboard' })}
      />
    )
  }

  return (
    <Dashboard
      progress={progress}
      onOpen={id => setView({ kind: 'module', id })}
      onExam={() => setView({ kind: 'exam' })}
      onReset={resetProgress}
    />
  )
}
