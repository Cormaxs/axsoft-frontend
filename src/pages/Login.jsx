import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import { Mail, Lock, LogIn } from 'lucide-react'; // Iconos para un look profesional

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await login(email, password);
            navigate('/dashboard');
        } catch (error) {
            alert("Credenciales incorrectas. Intenta de nuevo.");
        }
    };

    return (
        <div className="flex min-h-screen items-center justify-center bg-brand-bg px-4 py-12">
            <div className="w-full max-w-md">
                {/* Contenedor Principal */}
                <form 
                    onSubmit={handleSubmit} 
                    className="bg-white rounded-2xl shadow-xl overflow-hidden border border-brand-light/20"
                >
                    {/* Encabezado con color de marca */}
                    <div className="bg-brand-dark p-8 text-center">
                        <h1 className="text-3xl font-black text-brand-light tracking-tighter">
                            AXSOFT
                        </h1>
                        <p className="text-brand-bg/60 text-xs uppercase tracking-widest mt-1 font-medium">
                            Gestión de documentos
                        </p>
                    </div>

                    <div className="p-8 space-y-6">
                        <div className="text-center">
                            <h2 className="text-xl font-bold text-gray-800">Bienvenido</h2>
                            <p className="text-sm text-gray-500">Ingresa tus credenciales para continuar</p>
                        </div>

                        <div className="space-y-4">
                            {/* Campo Email */}
                            <div className="relative">
                                <label className="text-xs font-bold text-brand-dark uppercase ml-1">Email</label>
                                <div className="relative mt-1">
                                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                                    <input 
                                        type="email" 
                                        placeholder="ejemplo@axsoft.com" 
                                        className="input-field pl-10"
                                        onChange={e => setEmail(e.target.value)} 
                                        required 
                                    />
                                </div>
                            </div>

                            {/* Campo Password */}
                            <div className="relative">
                                <label className="text-xs font-bold text-brand-dark uppercase ml-1">Contraseña</label>
                                <div className="relative mt-1">
                                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                                    <input 
                                        type="password" 
                                        placeholder="••••••••" 
                                        className="input-field pl-10"
                                        onChange={e => setPassword(e.target.value)} 
                                        required 
                                    />
                                </div>
                            </div>
                        </div>

                        <button 
                            type="submit" 
                            className="btn-primary w-full py-3.5 flex items-center justify-center gap-2 text-base shadow-lg"
                        >
                            <LogIn size={20} />
                            Entrar al Sistema
                        </button>

                        <div className="pt-4 border-t border-gray-100 text-center">
                            <p className="text-sm text-gray-600">
                                ¿Eres nuevo?{' '}
                                <Link 
                                    to="/register" 
                                    className="text-brand-main font-bold hover:text-brand-dark transition-colors"
                                >
                                    Registrar Empresa
                                </Link>
                            </p>
                        </div>
                    </div>
                </form>

                {/* Pie de página fuera del card */}
                <p className="text-center text-gray-400 text-xs mt-8">
                    &copy; 2026 Axsoft Sistem. Todos los derechos reservados.
                </p>
            </div>
        </div>
    );
};

export default Login;