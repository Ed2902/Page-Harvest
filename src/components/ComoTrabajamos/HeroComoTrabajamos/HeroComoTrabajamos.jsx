import React from 'react'
import styles from './HeroComoTrabajamos.module.css'
// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion'

const HeroComoTrabajamos = () => {
  return (
    <motion.section
      className={styles.heroSection}
      initial={{ opacity: 0, y: -50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
    >
      <h1>¿Cómo trabajamos?</h1>
      <p>Transformamos tus residuos industriales en oportunidades reales.</p>
    </motion.section>
  )
}

export default HeroComoTrabajamos
