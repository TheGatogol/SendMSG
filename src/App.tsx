import { Navigate, Route, Routes } from 'react-router-dom'
import ForgotPassword from './pages/ForgotPassword'
import Login from './pages/Login'
import NotFound from './pages/NotFound'
import Register from './pages/Register'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/Iniciar-sesion" replace />} />
      <Route path="/Iniciar-sesion" element={<Login />} />
      <Route path="/Registro" element={<Register />} />
      <Route path="/Olvidaste-tu-contrasena" element={<ForgotPassword />} />
      <Route path="/No-encontrado" element={<NotFound />} />
      <Route path="*" element={<Navigate to="/No-encontrado" replace />} />
    </Routes>
  )
}

export default App