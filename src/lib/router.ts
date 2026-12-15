import { useEffect, useState } from 'react'

const read = () => window.location.hash.replace(/^#/, '')

export function useRoute() {
  const [route, setRoute] = useState(read())
  useEffect(() => {
    const on = () => {
      setRoute(read())
      window.scrollTo(0, 0)
    }
    window.addEventListener('hashchange', on)
    return () => window.removeEventListener('hashchange', on)
  }, [])
  return route
}
