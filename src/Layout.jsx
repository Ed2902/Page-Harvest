import Navbar from './components/Navbar/Navbar'
import { Outlet } from 'react-router-dom'
import styles from './Layout.module.css'

export default function Layout() {
  return (
    <>
      <Navbar />
      <main id='app-scroll' className={styles.main}>
        <Outlet />
      </main>
    </>
  )
}
