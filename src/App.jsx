import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { ThemeProvider } from './contexts/ThemeContext'
import { AuthProvider } from './contexts/AuthContext'
import ProtectedRoute from './components/ProtectedRoute'
import Layout from './components/Layout/Layout'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import NuevaFactura from './pages/NuevaFactura'
import ListadoComprobantes from './pages/ListadoComprobantes'
import DetalleComprobante from './pages/DetalleComprobante'
import Configuracion from './pages/Configuracion'
import PruebasSUNAT from './pages/PruebasSUNAT'
import ConsultaSUNAT from './pages/ConsultaSUNAT'
import PerfilUsuario from './pages/PerfilUsuario'

function App() {
  return (
    <Router>
      <AuthProvider>
        <ThemeProvider>
          <Routes>
            {/* Ruta de Login (pública) */}
            <Route path="/login" element={<Login />} />
            
            {/* Rutas protegidas */}
            <Route
              path="/*"
              element={
                <ProtectedRoute>
                  <Layout>
                    <Routes>
                      <Route path="/" element={<Dashboard />} />
                      <Route path="/nueva-factura" element={<NuevaFactura />} />
                      <Route path="/comprobantes" element={<ListadoComprobantes />} />
                      <Route path="/comprobante/:id" element={<DetalleComprobante />} />
                      <Route path="/perfil" element={<PerfilUsuario />} />
                      <Route path="/configuracion" element={<Configuracion />} />
                      <Route path="/consulta-sunat" element={<ConsultaSUNAT />} />
                      <Route path="/pruebas-sunat" element={<PruebasSUNAT />} />
                      
                      {/* Redirección para rutas no encontradas */}
                      <Route path="*" element={<Navigate to="/" replace />} />
                    </Routes>
                  </Layout>
                </ProtectedRoute>
              }
            />
          </Routes>
        </ThemeProvider>
      </AuthProvider>
    </Router>
  )
}

export default App
