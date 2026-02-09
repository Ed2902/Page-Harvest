import React from 'react'
import Footer from '../../components/Footer/Footer'
import Contacto from '../../components/Contacto/Contacto'
import styles from './Contactanos.module.css'

const Contactanos = () => {
  return (
    <>
      <main className={styles.container}>
        <section className={styles.seccion}>
          <Contacto />
        </section>
      </main>

      <Footer />
    </>
  )
}

export default Contactanos
