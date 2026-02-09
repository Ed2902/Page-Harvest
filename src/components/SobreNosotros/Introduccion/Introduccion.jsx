import React from 'react'
// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion'
import styles from './Introduccion.module.css'

const Introduccion = () => {
  return (
    <div className={styles.container}>
      {/* Sección de texto */}
      <motion.div
        className={styles.textContent}
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true, amount: 0.2 }}
      >
        <h2 className={styles.title}>¿Quiénes somos?</h2>
        <p className={styles.text}>
          En METAL HARVEST, nos especializamos en optimizar la gestión de
          residuos industriales y la logística internacional para nuestros
          aliados. Aseguramos prácticas ambientales, laborales y sociales
          responsables, transformando la logística y el comercio exterior en un
          motor de desarrollo sostenible.
        </p>
        <p className={styles.text}>
          Ofrecemos soluciones integrales que potencian el reciclaje de metales,
          reducen costos y optimizan sus importaciones, alineados con una visión
          comprometida con la sostenibilidad y el progreso.
        </p>
      </motion.div>

      {/* Imagen */}
      <motion.div
        className={styles.imageContainer}
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
        viewport={{ once: true, amount: 0.2 }}
      >
        <img
          src='/img/SobreNosotros/Harvest.webp'
          alt='Nuestra Empresa'
          className={styles.image}
        />
      </motion.div>
    </div>
  )
}

export default Introduccion
