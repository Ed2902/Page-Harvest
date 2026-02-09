import React from 'react'
import { useNavigate } from 'react-router-dom'
import styles from './DudasMetales.module.css'

const DudasMetales = () => {
  const navigate = useNavigate()

  const handleRedirect = () => {
    navigate('/Contactanos')
  }

  return (
    <section className={styles.container}>
      <h2 className={styles.title}>¿No sabes qué metal tienes?</h2>
      <p className={styles.description}>
        No te preocupes, nuestro equipo de expertos puede ayudarte a
        identificarlo. Envíanos una foto o una descripción y te orientaremos
        para darte la mejor cotización.
      </p>
      <div className={styles.actions}>
        <button className={styles.button} onClick={handleRedirect}>
          Consulta rápida
        </button>
        <button className={styles.secondaryButton} onClick={handleRedirect}>
          Subir fotos del material
        </button>
      </div>
    </section>
  )
}

export default DudasMetales
