import { doc, increment, serverTimestamp, setDoc } from 'firebase/firestore'
import { db } from '../firebase'

const cleanId = (value) =>
  String(value)
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9-]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80)

export function metricId(type, target) {
  return `${cleanId(type)}__${cleanId(target)}`
}

export async function trackInsight(type, target, label = target) {
  const id = metricId(type, target)

  try {
    await setDoc(
      doc(db, 'analytics', id),
      {
        type,
        target: cleanId(target),
        label,
        count: increment(1),
        lastUsedAt: serverTimestamp(),
      },
      { merge: true },
    )
  } catch (error) {
    console.warn('Insight tracking skipped:', error)
  }
}

export function hasTrackedOnce(key) {
  const storageKey = `ambuj-insight-${key}`
  if (localStorage.getItem(storageKey)) return true
  localStorage.setItem(storageKey, '1')
  return false
}
