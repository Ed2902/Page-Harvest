import React, { useEffect, useMemo, useState } from 'react'
import styles from './Carousel.module.css'

// Vite: ruta leading slash desde /src (NO relativa)
const modules = import.meta.glob('/src/assets/carrusel/*.webp', {
  eager: true,
  import: 'default',
})

export default function Carousel() {
  const images = useMemo(() => Object.values(modules), [])
  const [index, setIndex] = useState(0)

  useEffect(() => {
    if (!images.length) return

    const id = setInterval(() => {
      setIndex(prev => (prev + 1) % images.length)
    }, 3000)

    return () => clearInterval(id)
  }, [images.length])

  if (!images.length) {
    return (
      <div className={styles.fallback}>
        No se cargaron imágenes. Revisa que existan en:{' '}
        <b>src/assets/carrusel</b>
      </div>
    )
  }

  return (
    <div className={styles.carousel}>
      {images.map((img, i) => (
        <div
          key={img}
          className={`${styles.slide} ${i === index ? styles.active : ''}`}
          style={{ backgroundImage: `url("${img}")` }}
          aria-hidden={i !== index}
        />
      ))}

      {/* opcional: puntitos */}
      <div className={styles.dots}>
        {images.map((_, i) => (
          <button
            key={i}
            className={`${styles.dot} ${i === index ? styles.dotActive : ''}`}
            onClick={() => setIndex(i)}
            aria-label={`Ir a slide ${i + 1}`}
          />
        ))}
      </div>
    </div>
  )
}
