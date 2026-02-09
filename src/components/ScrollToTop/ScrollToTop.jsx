import { useLayoutEffect } from 'react'
import { useLocation } from 'react-router-dom'

function ScrollToTop() {
  const { pathname } = useLocation()

  useLayoutEffect(() => {
    requestAnimationFrame(() => {
      // window
      window.scrollTo(0, 0)

      // html/body (por si el scroll está ahí)
      document.documentElement.scrollTop = 0
      document.body.scrollTop = 0

      // tu contenedor principal (main)
      const el = document.getElementById('app-scroll')
      if (el) el.scrollTo({ top: 0, left: 0, behavior: 'auto' })
    })
  }, [pathname])

  return null
}

export default ScrollToTop
