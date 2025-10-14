import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import LoginRegister from './component/loginRegister/LoginRegister' // Importa tu componente LoginRegister
// Importa tu componente Home
import Home from './views/home/home' // Ajusta la ruta según la ubicación real del archivo

createRoot(document.getElementById('root')!).render(
  <BrowserRouter basename='/'>
    <Routes>
      <Route path='/' element={<Home />} />
      <Route path='/login-register' element={<LoginRegister />} />

      // rutas no encontradas
      <Route path='*' element={<main><p>page not found</p><a href="/">go to home</a></main>} />

    </Routes>
  </BrowserRouter>
)