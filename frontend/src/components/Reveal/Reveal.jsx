import { useEffect, useRef, useState } from 'react'


function Reveal({ children }) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const element = ref.current
    if (!element || !('IntersectionObserver' in window)) {
      setVisible(true)
      return
    }
    const observateur = new IntersectionObserver(
      ([entree]) => {
        if (entree.isIntersecting) {
          setVisible(true)
          observateur.disconnect()
        }
      },
      { threshold: 0.1 }
    )
    observateur.observe(element)
    return () => observateur.disconnect()
  }, [])

  return (
    <div ref={ref} className={visible ? 'reveal reveal-visible' : 'reveal'}>
      {children}
    </div>
  )
}

export default Reveal