import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
// Importa tu componente Home
import Home from './views/home/home' // Ajusta la ruta según la ubicación real del archivo

createRoot(document.getElementById('root')!).render(
  <BrowserRouter>
    <Routes>
      <Route path='/' element={<Home />} />



      // rutas no encontradas
      <Route path='*' element={<main><p>page not found</p><a href="/">go to home</a></main>} />

    </Routes>
  </BrowserRouter>
)