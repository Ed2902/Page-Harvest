import React from 'react'
import styles from './Footer.module.css'
import {
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaLinkedin,
  FaHome,
  FaBox,
  FaPhone,
  FaTruck,
  FaInfoCircle,
} from 'react-icons/fa'
import { Link } from 'react-router-dom'

const Footer = () => {
  return (
    <>
      {/* Footer de escritorio */}
      <div className={styles.footerDesktop}>
        <footer className={`${styles.footer} text-white`}>
          <div className='container py-5'>
            <div className='row gy-4'>
              {/* Columna 1 */}
              <div className='col-md-3'>
                <h5 className='mb-3'>♻️ Metal Harvest</h5>
                <p>
                  Transformamos tus metales industriales en valor. Recibe tu
                  oferta en menos de 24 horas.
                </p>
                <div className={styles.socialIcons}>
                  <a
                    href='https://facebook.com'
                    target='_blank'
                    rel='noopener noreferrer'
                  >
                    <FaFacebookF />
                  </a>
                  <a
                    href='https://twitter.com'
                    target='_blank'
                    rel='noopener noreferrer'
                  >
                    <FaTwitter />
                  </a>
                  <a
                    href='https://instagram.com'
                    target='_blank'
                    rel='noopener noreferrer'
                  >
                    <FaInstagram />
                  </a>
                  <a
                    href='https://linkedin.com'
                    target='_blank'
                    rel='noopener noreferrer'
                  >
                    <FaLinkedin />
                  </a>
                </div>
              </div>

              {/* Columna 2 */}
              <div className='col-md-2'>
                <h6 className='fw-bold mb-3'>Navegación</h6>
                <ul className={styles.linkList}>
                  <li>
                    <Link to='/materiales'>Inicio</Link>
                  </li>
                  <li>
                    <Link to='/materiales'>Materiales</Link>
                  </li>
                  <li>
                    <Link to='/materiales'>Contacto</Link>
                  </li>
                  <li>
                    <Link to='/materiales'>¿Cómo trabajamos?</Link>
                  </li>
                  <li>
                    <Link to='/materiales'>Sobre nosotros</Link>
                  </li>
                </ul>
              </div>

              {/* Columna 3 */}
              <div className='col-md-3'>
                <h6 className='fw-bold mb-3'>¿Tienes dudas?</h6>
                <ul className={styles.linkList}>
                  <li>
                    <Link to='/materiales'>Preguntas frecuentes</Link>
                  </li>
                  <li>
                    <Link to='/materiales'>Guía de evaluación</Link>
                  </li>
                  <li>
                    <Link to='/materiales'>Condiciones del servicio</Link>
                  </li>
                  <li>
                    <Link to='/materiales'>Soporte</Link>
                  </li>
                </ul>
              </div>

              {/* Columna 4 (Dejar vacía) */}
              <div className='col-md-4'>
                <h6 className='fw-bold mb-3'>Últimas noticias</h6>
                <div className={styles.blogPost}></div>
              </div>
            </div>
          </div>

          <div className={`text-center py-3 border-top ${styles.bottomBar}`}>
            <div className='container d-flex flex-column flex-md-row justify-content-between align-items-center'>
              <div className={styles.legalLinks}>
                <span>Diseñado por: ED Soft</span>
                <span>Propiedad de Metal Harvest</span>
              </div>
              <span>&copy; {new Date().getFullYear()} Metal Harvest</span>
            </div>
          </div>
        </footer>
      </div>

      {/* Footer móvil */}
      <div className={styles.footerMobile}>
        <nav className={styles.mobileNav}>
          <Link to='/materiales'>
            <FaHome />
          </Link>
          <Link to='/materiales'>
            <FaBox />
          </Link>
          <Link to='/materiales'>
            <FaTruck />
          </Link>
          <Link to='/materiales'>
            <FaInfoCircle />
          </Link>
          <Link to='/materiales'>
            <FaPhone />
          </Link>
        </nav>
      </div>
    </>
  )
}

export default Footer
