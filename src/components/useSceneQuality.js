import { useEffect, useRef, useState } from 'react'

export function useSceneQuality() {
  const ref = useRef(null)
  const [visible, setVisible] = useState(true)
  const [pageVisible, setPageVisible] = useState(!document.hidden)
  const [compact, setCompact] = useState(() => window.matchMedia('(max-width: 768px)').matches)
  useEffect(() => {
    const query = window.matchMedia('(max-width: 768px)')
    const resize = () => setCompact(query.matches)
    const visibility = () => setPageVisible(!document.hidden)
    query.addEventListener('change', resize)
    document.addEventListener('visibilitychange', visibility)
    const observer = typeof IntersectionObserver !== 'undefined' ? new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting)) : null
    if (ref.current) observer?.observe(ref.current)
    return () => {
      observer?.disconnect()
      query.removeEventListener('change', resize)
      document.removeEventListener('visibilitychange', visibility)
    }
  }, [])
  return { ref, active: visible && pageVisible, compact }
}
