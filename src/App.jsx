import { Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import Terminos from './pages/Terminos'
import LibroReclamaciones from './pages/LibroReclamaciones'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="terminos" element={<Terminos />} />
        <Route path="libro-reclamaciones" element={<LibroReclamaciones />} />
        <Route path="*" element={<Home />} />
      </Route>
    </Routes>
  )
}
