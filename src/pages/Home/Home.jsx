// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion'
import Footer from '../../components/Footer/Footer'
import Carousel from '../../components/Home/Carrusel/Carousel'
import HeroCarrusel from '../../components/Home/HeroCarrusel/HeroCarrusel'
import Funcionamiento from '../../components/Home/Funcionamiento/Funcionamiento'
import FeatureCards from '../../components/Home/FeatureCards/FeatureCards'
import Linea from '../../components/Home/Linea/Linea'
import SobreMetal from '../../components/Home/SobreMetal/SobreMetal'
import Contacto from '../../components/Contacto/Contacto'

import styles from './Home.module.css'

const fadeUp = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0 },
}

const Home = () => {
  return (
    <>
      {/* HERO full width */}
      <section className={styles.heroOverlay}>
        <div className={styles.heroInner}>
          <Carousel />
          <HeroCarrusel />
        </div>
      </section>

      {/* CONTENIDO full width (sin max-width) */}
      <div className={styles.container}>
        <motion.section
          className={styles.howItWorksSection}
          variants={fadeUp}
          initial='hidden'
          whileInView='visible'
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className={styles.howItWorksTitle}>
            ¿Cómo funciona Metal Harvest?
          </h2>
          <Funcionamiento />
        </motion.section>

        <motion.section
          className={styles.materialsSection}
          variants={fadeUp}
          initial='hidden'
          whileInView='visible'
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className={styles.sectionTitle}>Materiales que compramos</h2>
          <p className={styles.sectionDescription}>
            En Metal Harvest nos especializamos en la recolección, análisis y
            compra de materiales metálicos industriales. Trabajamos con una
            amplia variedad de metales para garantizar un proceso de reciclaje
            eficiente, seguro y sostenible. Conoce algunos de los materiales que
            más recibimos:
          </p>
          <FeatureCards />
        </motion.section>

        <motion.section
          className={styles.seccion}
          variants={fadeUp}
          initial='hidden'
          whileInView='visible'
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className={styles.sectionTitle}>¿Cómo trabajamos?</h2>
          <Linea />
        </motion.section>

        <motion.section
          className={styles.sectionTitle}
          variants={fadeUp}
          initial='hidden'
          whileInView='visible'
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2>Sobre Metal Harvest</h2>
          <br />
          <SobreMetal />
        </motion.section>

        <motion.section
          className={styles.sectionTitle}
          variants={fadeUp}
          initial='hidden'
          whileInView='visible'
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2>Contáctanos</h2>
          <Contacto />
        </motion.section>

        <Footer />
      </div>

      <motion.div style={{ display: 'none' }} />
    </>
  )
}

export default Home
