import React, { useState, useEffect } from 'react';
import Layout from '../components/Layout';
import api from '../api/axios';
import { UserPlus, Users, Trash2, Mail, Shield, Calendar } from 'lucide-react';

const Usuarios = () => {
    const [employees, setEmployees] = useState([]);
    const [loading, setLoading] = useState(true);
    const [formData, setFormData] = useState({
        email: '',
        password: '',
        role: 'usuario'
    });

    // Cargar empleados al montar el componente
    const fetchEmployees = async () => {
        try {
            const res = await api.get('/auth/employees');
            setEmployees(res.data.employees || []);
            setLoading(false);
        } catch (error) {
            console.error("Error al obtener empleados", error);
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchEmployees();
    }, []);

    const handleCreate = async (e) => {
        e.preventDefault();
        try {
            await api.post('/auth/create-employee', formData);
            alert("Empleado registrado con éxito");
            setFormData({ email: '', password: '', role: 'usuario' });
            fetchEmployees(); // Recargar la lista automáticamente
        } catch (error) {
            alert(error.response?.data?.message || "Error al crear empleado");
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm("¿Estás seguro de eliminar este acceso?")) {
            try {
                await api.delete(`/auth/employee/${id}`); // Asumiendo que agregaste la ruta delete
                fetchEmployees();
            } catch (error) {
                alert("Error al eliminar");
            }
        }
    };

    return (
        <Layout>
            <div className="space-y-8">
                {/* CABECERA */}
                <div className="flex items-center gap-4 border-b border-slate-200 pb-6">
                    <div className="p-3 bg-blue-600 text-white rounded-2xl shadow-lg shadow-blue-100">
                        <Users size={24} />
                    </div>
                    <div>
                        <h1 className="text-2xl font-black text-slate-900 tracking-tight">Gestión de Personal</h1>
                        <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Control de accesos al sistema</p>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    
                    {/* COLUMNA IZQUIERDA: FORMULARIO */}
                    <div className="lg:col-span-1">
                        <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm sticky top-8">
                            <div className="flex items-center gap-2 mb-6">
                                <UserPlus size={18} className="text-blue-600" />
                                <h2 className="text-sm font-black text-slate-800 uppercase tracking-widest">Nuevo Ingreso</h2>
                            </div>
                            
                            <form onSubmit={handleCreate} className="space-y-4">
                                <div className="space-y-1">
                                    <label className="text-[10px] font-black text-slate-400 uppercase ml-2">Email de Acceso</label>
                                    <input 
                                        type="email" 
                                        placeholder="ejemplo@axsoft.com" 
                                        className="w-full bg-slate-50 border-none rounded-2xl p-4 text-sm font-bold focus:ring-2 focus:ring-blue-500 transition-all"
                                        value={formData.email} 
                                        onChange={e => setFormData({...formData, email: e.target.value})} 
                                        required 
                                    />
                                </div>

                                <div className="space-y-1">
                                    <label className="text-[10px] font-black text-slate-400 uppercase ml-2">Contraseña Temporal</label>
                                    <input 
                                        type="password" 
                                        placeholder="••••••••" 
                                        className="w-full bg-slate-50 border-none rounded-2xl p-4 text-sm font-bold focus:ring-2 focus:ring-blue-500 transition-all"
                                        value={formData.password} 
                                        onChange={e => setFormData({...formData, password: e.target.value})} 
                                        required 
                                    />
                                </div>

                                <div className="space-y-1">
                                    <label className="text-[10px] font-black text-slate-400 uppercase ml-2">Nivel de Permisos</label>
                                    <select 
                                        className="w-full bg-slate-50 border-none rounded-2xl p-4 text-sm font-bold focus:ring-2 focus:ring-blue-500 transition-all appearance-none"
                                        value={formData.role} 
                                        onChange={e => setFormData({...formData, role: e.target.value})}
                                    >
                                        <option value="usuario">Usuario (Solo Ventas)</option>
                                        <option value="admin">Administrador (Full)</option>
                                    </select>
                                </div>

                                <button className="w-full bg-slate-900 text-white font-black py-4 rounded-2xl hover:bg-blue-600 transition-all shadow-lg shadow-slate-200 mt-4 flex items-center justify-center gap-2">
                                    REGISTRAR AHORA
                                </button>
                            </form>
                        </div>
                    </div>

                    {/* COLUMNA DERECHA: TABLA DE EMPLEADOS */}
                    <div className="lg:col-span-2">
                        <div className="bg-white rounded-[2.5rem] border border-slate-100 shadow-sm overflow-hidden">
                            <div className="p-8 border-b border-slate-50 flex justify-between items-center">
                                <h3 className="text-sm font-black text-slate-800 uppercase tracking-widest">Personal Activo</h3>
                                <span className="bg-blue-50 text-blue-600 px-3 py-1 rounded-full text-[10px] font-black uppercase">
                                    {employees.length} Registrados
                                </span>
                            </div>

                            <div className="overflow-x-auto">
                                <table className="w-full text-left border-collapse">
                                    <thead>
                                        <tr className="bg-slate-50/50">
                                            <th className="p-6 text-[10px] font-black text-slate-400 uppercase tracking-widest">Usuario</th>
                                            <th className="p-6 text-[10px] font-black text-slate-400 uppercase tracking-widest">Rol</th>
                                            <th className="p-6 text-[10px] font-black text-slate-400 uppercase tracking-widest">Alta</th>
                                            <th className="p-6 text-[10px] font-black text-slate-400 uppercase tracking-widest"></th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-slate-50">
                                        {employees.map((emp) => (
                                            <tr key={emp._id} className="hover:bg-slate-50/30 transition-colors group">
                                                <td className="p-6">
                                                    <div className="flex items-center gap-3">
                                                        <div className="w-10 h-10 bg-slate-100 rounded-xl flex items-center justify-center text-slate-500 group-hover:bg-blue-100 group-hover:text-blue-600 transition-colors">
                                                            <Mail size={18} />
                                                        </div>
                                                        <span className="text-sm font-bold text-slate-700">{emp.email}</span>
                                                    </div>
                                                </td>
                                                <td className="p-6">
                                                    <div className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-[10px] font-black uppercase ${
                                                        emp.role === 'admin' ? 'bg-amber-50 text-amber-600' : 'bg-emerald-50 text-emerald-600'
                                                    }`}>
                                                        <Shield size={12} />
                                                        {emp.role}
                                                    </div>
                                                </td>
                                                <td className="p-6">
                                                    <div className="flex items-center gap-2 text-slate-400">
                                                        <Calendar size={14} />
                                                        <span className="text-xs font-bold">
                                                            {new Date(emp.createdAt).toLocaleDateString()}
                                                        </span>
                                                    </div>
                                                </td>
                                                <td className="p-6 text-right">
                                                    <button 
                                                        onClick={() => handleDelete(emp._id)}
                                                        className="p-2 text-slate-300 hover:text-red-500 transition-colors"
                                                    >
                                                        <Trash2 size={18} />
                                                    </button>
                                                </td>
                                            </tr>
                                        ))}
                                        {employees.length === 0 && !loading && (
                                            <tr>
                                                <td colSpan="4" className="p-20 text-center">
                                                    <p className="text-xs font-black text-slate-300 uppercase tracking-widest">No hay empleados registrados</p>
                                                </td>
                                            </tr>
                                        )}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </Layout>
    );
};

export default Usuarios;