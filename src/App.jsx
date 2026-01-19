import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ProtectedRoute } from './routes/ProtectedRoute';

import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx"; // Crear Empresa
import Dashboard from "./pages/Dashboard.jsx";
import Ventas from "./pages/Ventas.jsx";
import Usuarios from "./pages/Usuarios.jsx"; // Crear Empleados
import Perfil from "./pages/Perfil.jsx";
import Compras from './pages/compras.jsx';
import Gastos from './pages/gastos.jsx';

function App() {
    return (
        <AuthProvider>
            <BrowserRouter>
                <Routes>
                    {/* Rutas Públicas */}
                    <Route path="/login" element={<Login />} />
                    <Route path="/register" element={<Register />} />
                    
                    {/* Rutas Protegidas */}
                    <Route element={<ProtectedRoute />}>
                        <Route path="/dashboard" element={<Dashboard />} />
                        <Route path="/ventas" element={<Ventas />} />
                        <Route path="/usuarios" element={<Usuarios />} />
                        <Route path="/perfil" element={<Perfil />} />
                        <Route path="/compras" element={<Compras />} />
                        <Route path="/gastos" element={<Gastos />} />
                    </Route>

                    <Route path="*" element={<Navigate to="/dashboard" />} />
                </Routes>
            </BrowserRouter>
        </AuthProvider>
    );
}

export default App;