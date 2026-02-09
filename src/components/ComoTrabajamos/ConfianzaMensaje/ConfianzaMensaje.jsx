import React from 'react'
import styles from './ConfianzaMensaje.module.css'

const ConfianzaMensaje = () => {
  return (
    <section className={styles.confianzaSection}>
      <div className={styles.contenido}>
        <h2 className={styles.titulo}>Confianza que genera resultados</h2>
        <p className={styles.subtitulo}>
          Más de 10 años de experiencia transformando metales en valor para
          nuestros clientes.
        </p>
        <p className={styles.descripcion}>
          Nos enfocamos en ofrecerte procesos claros y seguros, con
          transparencia en cada operación. Nuestro compromiso es garantizar una
          experiencia eficiente y profesional, desde la recogida de tus
          materiales hasta la liquidación final.
        </p>
        <div className={styles.badges}>
          <span className={styles.badge}>✔️ Transparencia garantizada</span>
          <span className={styles.badge}>🚚 Logística eficiente</span>
          <span className={styles.badge}>💰 Pago seguro y rápido</span>
        </div>
      </div>
    </section>
  )
}

export default ConfianzaMensaje
