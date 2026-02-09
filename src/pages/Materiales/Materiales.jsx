import React from 'react'
// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion' // Importamos Framer Motion
import Footer from '../../components/Footer/Footer'
import styles from './Materiales.module.css'
import ListadoMateriales from '../../components/Materiales/ListadoMateriales/ListadoMateriales'
import GaleriaEjemplos from '../../components/Materiales/GaleriaEjemplos/GaleriaEjemplos'
import Contacto from '../../components/Contacto/Contacto'
import IntroMateriales from '../../components/Materiales/IntroMateriales/IntroMateriales'
import DudasMetales from '../../components/Materiales/DudasMetales/DudasMetales'
import FAQMateriales from '../../components/Materiales/FAQMateriales/FAQMateriales'

const Materiales = () => {
  // Definimos una animación genérica para todas las secciones
  const sectionAnimation = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  }

  return (
    <>
      <main className={styles.container}>
        {[
          <IntroMateriales />,
          <ListadoMateriales />,
          <DudasMetales />,
          <GaleriaEjemplos />,
          <FAQMateriales />,
          <Contacto />,
        ].map((Component, index) => (
          <motion.section
            key={index}
            className={styles.seccion}
            initial='hidden'
            whileInView='visible'
            viewport={{ once: true }}
            variants={sectionAnimation}
          >
            {Component}
          </motion.section>
        ))}
      </main>

      <Footer />
    </>
  )
}

export default Materiales
