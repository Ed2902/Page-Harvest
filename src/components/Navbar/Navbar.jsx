import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import styles from './Navbar.module.css'
import logo from '../../assets/Harvest.webp'

// Íconos
import { FaHome, FaBox, FaTruck, FaInfoCircle, FaPhone } from 'react-icons/fa'

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false)
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768)
  const location = useLocation()

  // Efecto de scroll para aplicar fondo transparente al menú
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Detectar si es móvil (se actualiza al redimensionar)
  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768)
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  // Contenido del menú (compartido en móvil y escritorio)
  const renderMenu = (
    <nav className={`${styles.menuBox} ${scrolled ? styles.menuScrolled : ''}`}>
      <ul className={styles.menu}>
        <li>
          <Link
            to='/'
            className={`${styles.link} ${
              location.pathname === '/' ? styles.active : ''
            }`}
          >
            <span className={styles.icon}>
              <FaHome />
            </span>
            <span className={styles.text}>Inicio</span>
          </Link>
        </li>
        <li>
          <Link
            to='/materiales'
            className={`${styles.link} ${
              location.pathname === '/materiales' ? styles.active : ''
            }`}
          >
            <span className={styles.icon}>
              <FaBox />
            </span>
            <span className={styles.text}>Materiales</span>
          </Link>
        </li>
        <li>
          <Link
            to='/ComoTrabajamos'
            className={`${styles.link} ${
              location.pathname === '/ComoTrabajamos' ? styles.active : ''
            }`}
          >
            <span className={styles.icon}>
              <FaTruck />
            </span>
            <span className={styles.text}>¿Cómo trabajamos?</span>
          </Link>
        </li>
        <li>
          <Link
            to='/SobreNosotros'
            className={`${styles.link} ${
              location.pathname === '/SobreNosotros' ? styles.active : ''
            }`}
          >
            <span className={styles.icon}>
              <FaInfoCircle />
            </span>
            <span className={styles.text}>Sobre nosotros</span>
          </Link>
        </li>
        <li>
          <Link
            to='/Contactanos'
            className={`${styles.link} ${
              location.pathname === '/Contactanos' ? styles.active : ''
            }`}
          >
            <span className={styles.icon}>
              <FaPhone />
            </span>
            <span className={styles.text}>Contacto</span>
          </Link>
        </li>
      </ul>
    </nav>
  )

  return (
    <>
      <header className={styles.header}>
        <div className={styles.logoBox}>
          <Link to='/'>
            <img src={logo} alt='Metal Harvest Logo' className={styles.logo} />
          </Link>
        </div>

        {/* En escritorio, el menú va dentro del header */}
        {!isMobile && renderMenu}
      </header>

      {/* En móviles, el menú va fuera del header y fijo abajo */}
      {isMobile && renderMenu}
    </>
  )
}

export default Navbar
