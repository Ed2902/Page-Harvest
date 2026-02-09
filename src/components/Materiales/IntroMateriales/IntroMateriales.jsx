import React from 'react'
import styles from './IntroMateriales.module.css'

const IntroMateriales = () => {
  return (
    <section className={styles.introContainer}>
      <h1 className={styles.title}>Materiales que Compramos</h1>
      <h2 className={styles.subtitle}>
        Transformamos tus metales industriales en valor
      </h2>
      <p className={styles.description}>
        Somos especialistas en metales industriales. Desde cobre hasta metales
        de alta resistencia como el tungsteno, te ayudamos a identificar,
        evaluar y cotizar tus materiales rápidamente. Si tienes dudas sobre tu
        metal, aquí te guiamos.
      </p>
    </section>
  )
}

export default IntroMateriales
