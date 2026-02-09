import { Routes, Route } from 'react-router-dom'
import Layout from '../Layout'

import Home from '../pages/Home/Home'
import Materiales from '../pages/Materiales/Materiales'
import Contactanos from '../pages/Contactanos/Contactanos'
import ComoTrabajamos from '../pages/ComoTrabajamos/ComoTrabajamos'
import SobreNosotros from '../pages/SobreNosotros/SobreNosotros'

const AppRoutes = () => {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path='/' element={<Home />} />
        <Route path='/materiales' element={<Materiales />} />
        <Route path='/Contactanos' element={<Contactanos />} />
        <Route path='/ComoTrabajamos' element={<ComoTrabajamos />} />
        <Route path='/SobreNosotros' element={<SobreNosotros />} />
      </Route>
    </Routes>
  )
}

export default AppRoutes
