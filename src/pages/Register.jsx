import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../api/axios';
import { Building2, Hash, Mail, Lock, UserPlus } from 'lucide-react';

const Register = () => {
    const [formData, setFormData] = useState({
        email: '',
        password: '',
        factoryName: '',
        taxId: ''
    });
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await api.post('/auth/register', formData);
            alert("Empresa creada con éxito. Ahora puedes iniciar sesión.");
            navigate('/login');
        } catch (error) {
            alert(error.response?.data?.message || "Error al registrar empresa");
        }
    };

    return (
        <div className="flex min-h-screen items-center justify-center bg-brand-bg px-4 py-12">
            <div className="w-full max-w-lg">
                <form 
                    onSubmit={handleSubmit} 
                    className="bg-white rounded-2xl shadow-xl overflow-hidden border border-brand-light/20"
                >
                    {/* Header con identidad de marca */}
                    <div className="bg-brand-dark p-6 text-center">
                        <h1 className="text-2xl font-black text-brand-light tracking-tighter">
                            AXSOFT
                        </h1>
                        <p className="text-brand-bg/60 text-[10px] uppercase tracking-widest mt-1 font-bold">
                            Registro de Nueva Empresa
                        </p>
                    </div>

                    <div className="p-8 space-y-6">
                        <div className="border-b border-gray-100 pb-4">
                            <h2 className="text-xl font-bold text-gray-800">Crea tu cuenta</h2>
                            <p className="text-sm text-gray-500">Configura tu frutería familiar en segundos</p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {/* Sección del Negocio */}
                            <div className="space-y-4">
                                <p className="text-xs font-black text-brand-main uppercase tracking-wider">Negocio</p>
                                
                                <div className="space-y-1">
                                    <label className="text-xs font-bold text-gray-500 ml-1">Nombre Comercial</label>
                                    <div className="relative">
                                        <Building2 className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                                        <input 
                                            type="text" 
                                            placeholder="Frutería Familiar" 
                                            className="input-field pl-10"
                                            onChange={e => setFormData({...formData, factoryName: e.target.value})} 
                                            required 
                                        />
                                    </div>
                                </div>

                                <div className="space-y-1">
                                    <label className="text-xs font-bold text-gray-500 ml-1">Tax ID / RUT</label>
                                    <div className="relative">
                                        <Hash className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                                        <input 
                                            type="text" 
                                            placeholder="900123456-1" 
                                            className="input-field pl-10"
                                            onChange={e => setFormData({...formData, taxId: e.target.value})} 
                                            required 
                                        />
                                    </div>
                                </div>
                            </div>

                            {/* Sección de Acceso */}
                            <div className="space-y-4">
                                <p className="text-xs font-black text-brand-main uppercase tracking-wider">Dueño</p>
                                
                                <div className="space-y-1">
                                    <label className="text-xs font-bold text-gray-500 ml-1">Email de Acceso</label>
                                    <div className="relative">
                                        <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                                        <input 
                                            type="email" 
                                            placeholder="dueño@axsoft.com" 
                                            className="input-field pl-10"
                                            onChange={e => setFormData({...formData, email: e.target.value})} 
                                            required 
                                        />
                                    </div>
                                </div>

                                <div className="space-y-1">
                                    <label className="text-xs font-bold text-gray-500 ml-1">Contraseña</label>
                                    <div className="relative">
                                        <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                                        <input 
                                            type="password" 
                                            placeholder="••••••••" 
                                            className="input-field pl-10"
                                            onChange={e => setFormData({...formData, password: e.target.value})} 
                                            required 
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="pt-4">
                            <button 
                                type="submit" 
                                className="btn-primary w-full py-3.5 flex items-center justify-center gap-2 text-base shadow-lg"
                            >
                                <UserPlus size={20} />
                                Registrar Empresa y Dueño
                            </button>
                        </div>

                        <p className="text-center text-sm text-gray-600">
                            ¿Ya tienes una empresa registrada?{' '}
                            <Link to="/login" className="text-brand-main font-bold hover:text-brand-dark transition-colors">
                                Inicia Sesión
                            </Link>
                        </p>
                    </div>
                </form>
                
                <p className="text-center text-gray-400 text-[10px] mt-8 uppercase tracking-widest">
                    Axsoft Sistem &copy; 2026 - Gestión Frutícola y Ventas
                </p>
            </div>
        </div>
    );
};

export default Register;