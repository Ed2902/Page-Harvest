import React from 'react'
import Footer from '../../components/Footer/Footer'
import styles from './ComoTrabajamos.module.css'
import Contacto from '../../components/Contacto/Contacto'

// Componentes
import HeroComoTrabajamos from '../../components/ComoTrabajamos/HeroComoTrabajamos/HeroComoTrabajamos'
import ProcesoPaso from '../../components/ComoTrabajamos/ProcesoPaso/ProcesoPaso'
import ConfianzaMensaje from '../../components/ComoTrabajamos/ConfianzaMensaje/ConfianzaMensaje'

const ComoTrabajamos = () => {
  return (
    <>
      <main className={styles.container}>
        <section className={styles.seccion}>
          <HeroComoTrabajamos />
        </section>

        <section className={styles.seccion}>
          <ProcesoPaso />
        </section>

        <section className={styles.seccion}>
          <ConfianzaMensaje />
        </section>

        <section className={styles.seccion}>
          <Contacto />
        </section>
      </main>

      <Footer />
    </>
  )
}

export default ComoTrabajamos
