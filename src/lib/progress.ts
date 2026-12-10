import { collection, doc, getDoc, getDocs, orderBy, query, serverTimestamp, setDoc, addDoc } from 'firebase/firestore'
import { db } from '@/lib/firebase'

export interface LessonProgress {
  lessonId: string
  completed: boolean
  lastActivityIndex?: number
  score?: number
  total?: number
  updatedAt?: unknown
}

export interface ActivityResult {
  lessonId: string
  activityId: string
  correct: boolean
  attempts?: number
  createdAt?: unknown
}

function requireDb() {
  if (!db) throw new Error('Firestore is not configured.')
  return db
}

// users/{uid}/progress/{lessonId}
export async function saveLessonProgress(uid: string, lessonId: string, data: Partial<LessonProgress>) {
  await setDoc(
    doc(requireDb(), 'users', uid, 'progress', lessonId),
    { ...data, lessonId, updatedAt: serverTimestamp() },
    { merge: true },
  )
}

export async function getLessonProgress(uid: string, lessonId: string) {
  const snap = await getDoc(doc(requireDb(), 'users', uid, 'progress', lessonId))
  return snap.exists() ? (snap.data() as LessonProgress) : null
}

export async function getAllProgress(uid: string) {
  const snap = await getDocs(collection(requireDb(), 'users', uid, 'progress'))
  return snap.docs.map((d) => d.data() as LessonProgress)
}

// users/{uid}/hints/{docId}
export async function logHintUsed(uid: string, docId: string, field = 'hintUsed') {
  await setDoc(doc(requireDb(), 'users', uid, 'hints', docId), { [field]: true }, { merge: true })
}

// users/{uid}/attempts/{docId}
export async function logAttempts(uid: string, docId: string, field: string, count: number) {
  await setDoc(doc(requireDb(), 'users', uid, 'attempts', docId), { [field]: count }, { merge: true })
}

// users/{uid}/results/{autoId}
export async function saveActivityResult(uid: string, result: Omit<ActivityResult, 'createdAt'>) {
  await addDoc(collection(requireDb(), 'users', uid, 'results'), { ...result, createdAt: serverTimestamp() })
}

export async function getResults(uid: string) {
  const snap = await getDocs(query(collection(requireDb(), 'users', uid, 'results'), orderBy('createdAt', 'desc')))
  return snap.docs.map((d) => d.data() as ActivityResult)
}
