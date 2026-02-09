import React from 'react'
// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion'

import Footer from '../../components/Footer/Footer'
import styles from './SobreNosotros.module.css'

//componentes
import Introduccion from '../../components/SobreNosotros/Introduccion/Introduccion'
import Compromiso from '../../components/SobreNosotros/Compromiso/Compromiso'
import Objetivos from '../../components/SobreNosotros/Objetivos/Objetivos'
import Beneficios from '../../components/SobreNosotros/Beneficios/Beneficios'
import Diferenciadores from '../../components/SobreNosotros/Diferenciadores/Diferenciadores'

const SobreNosotros = () => {
  const sectionAnimation = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 2,
      y: 0,
      transition: { duration: 1 },
    },
  }

  return (
    <>
      <main className={styles.container}>
        <motion.section
          className={styles.seccion}
          initial='hidden'
          whileInView='visible'
          variants={sectionAnimation}
          viewport={{ once: true }}
        >
          <Introduccion />
        </motion.section>

        <motion.section
          className={styles.seccion}
          initial='hidden'
          whileInView='visible'
          variants={sectionAnimation}
          viewport={{ once: true }}
        >
          <Compromiso />
        </motion.section>

        <motion.section
          className={styles.seccion}
          initial='hidden'
          whileInView='visible'
          variants={sectionAnimation}
          viewport={{ once: true }}
        >
          <Objetivos />
        </motion.section>

        <motion.section
          className={styles.seccion}
          initial='hidden'
          whileInView='visible'
          variants={sectionAnimation}
          viewport={{ once: true }}
        >
          <Beneficios />
        </motion.section>

        <motion.section
          className={styles.seccion}
          initial='hidden'
          whileInView='visible'
          variants={sectionAnimation}
          viewport={{ once: true }}
        >
          <Diferenciadores />
        </motion.section>
      </main>

      <Footer />
    </>
  )
}

export default SobreNosotros
