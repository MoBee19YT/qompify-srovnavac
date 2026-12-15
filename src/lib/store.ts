import { useSyncExternalStore } from 'react'

// tiny localStorage-backed store (compare list)

function make<T>(key: string, empty: T) {
  const listeners = new Set<() => void>()
  let cache = ''
  const raw = () => localStorage.getItem(key) ?? JSON.stringify(empty)
  const get = (): T => JSON.parse(raw())
  const set = (v: T) => {
    localStorage.setItem(key, JSON.stringify(v))
    listeners.forEach((l) => l())
  }
  const subscribe = (l: () => void) => {
    listeners.add(l)
    window.addEventListener('storage', l)
    return () => {
      listeners.delete(l)
      window.removeEventListener('storage', l)
    }
  }
  const snapshot = () => {
    const r = raw()
    if (r !== cache) cache = r
    return cache
  }
  const use = (): T => JSON.parse(useSyncExternalStore(subscribe, snapshot))
  return { get, set, use }
}

export const compareStore = make<string[]>('qompify.cmp2', ['', ''])

export function toggleCompare(slug: string) {
  const l = [...compareStore.get()]
  const at = l.indexOf(slug)
  if (at >= 0) l[at] = ''
  else {
    const free = l.indexOf('')
    l[free >= 0 ? free : 1] = slug
  }
  compareStore.set(l)
}
export function setSlot(i: number, slug: string) {
  const l = [...compareStore.get()]
  l[i] = slug
  compareStore.set(l)
}
