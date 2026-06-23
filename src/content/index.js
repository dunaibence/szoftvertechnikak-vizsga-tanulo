import teszt from './teszt.js'
import f1 from './f1-nyelvi.js'
import f2 from './f2-xaml.js'
import f3 from './f3-szal.js'
import f4 from './f4-mintak.js'

export const modules = [teszt, f1, f2, f3, f4]

// Minden gyakorlófeladat egy helyen (próbavizsgához)
export const allExercises = modules.flatMap(m =>
  m.exercises.map(ex => ({ ...ex, moduleId: m.id, moduleTitle: m.title }))
)

export const totalPoints = modules.reduce((s, m) => s + m.points, 0)
