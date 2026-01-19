import React, { useState, useEffect } from 'react';
import Layout from '../components/Layout';
import api from '../api/axios';
import { 
    User, Building2, Mail, Fingerprint, Calendar, 
    Save, ShieldCheck, BadgeCheck, Globe, Hash 
} from 'lucide-react';

const Perfil = () => {
    const [userEmail, setUserEmail] = useState('');
    const [factory, setFactory] = useState({ name: '', taxId: '' });
    const [metaData, setMetaData] = useState({ role: '', createdAt: '' });
    const [loading, setLoading] = useState(true);
    const [updating, setUpdating] = useState({ user: false, factory: false });

    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const res = await api.get('/auth/profile');
                setUserEmail(res.data.email);
                setMetaData({
                    role: res.data.role,
                    createdAt: new Date(res.data.createdAt).toLocaleDateString('es-ES', {
                        year: 'numeric', month: 'long', day: 'numeric'
                    })
                });
                
                if (res.data.factoryId) {
                    setFactory({
                        name: res.data.factoryId.name || '',
                        taxId: res.data.factoryId.taxId || ''
                    });
                }
            } catch (error) {
                console.error("Error al cargar perfil", error);
            } finally {
                setLoading(false);
            }
        };
        fetchProfile();
    }, []);

    const handleUpdate = async (type) => {
        setUpdating(prev => ({ ...prev, [type]: true }));
        try {
            if (type === 'user') {
                await api.post('/auth/update-me', { email: userEmail });
            } else {
                await api.post('/auth/update-factory', factory);
            }
            // Podrías usar una notificación tipo Toast aquí
            alert("Información actualizada correctamente");
        } catch (error) {
            alert("Error al actualizar los datos");
        } finally {
            setUpdating(prev => ({ ...prev, [type]: false }));
        }
    };

    if (loading) return (
        <Layout>
            <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4">
                <div className="w-12 h-12 border-4 border-slate-200 border-t-blue-600 rounded-full animate-spin"></div>
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest animate-pulse">Sincronizando Perfil...</p>
            </div>
        </Layout>
    );

    return (
        <Layout>
            <div className="max-w-5xl mx-auto space-y-6 md:space-y-8 pb-10">
                
                {/* HEADER DE PERFIL ADAPTATIVO */}
                <div className="bg-slate-900 rounded-[2.5rem] p-6 md:p-10 text-white shadow-2xl relative overflow-hidden border border-slate-800">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl"></div>
                    
                    <div className="relative z-10 flex flex-col md:flex-row items-center gap-6 md:gap-10">
                        <div className="relative group">
                            <div className="w-24 h-24 md:w-32 md:h-32 bg-gradient-to-tr from-blue-600 to-blue-400 rounded-[2rem] flex items-center justify-center text-4xl font-black shadow-2xl rotate-3 group-hover:rotate-0 transition-transform duration-500">
                                {userEmail[0]?.toUpperCase()}
                            </div>
                            <div className="absolute -bottom-2 -right-2 bg-emerald-500 p-2 rounded-xl border-4 border-slate-900 shadow-xl">
                                <BadgeCheck size={20} className="text-white" />
                            </div>
                        </div>

                        <div className="flex-1 text-center md:text-left space-y-4">
                            <div>
                                <h1 className="text-2xl md:text-4xl font-black tracking-tighter break-all">{userEmail}</h1>
                                <p className="text-blue-400 font-bold text-xs md:text-sm uppercase tracking-[0.2em] mt-1 italic">Usuario Verificado</p>
                            </div>
                            
                            <div className="flex flex-wrap justify-center md:justify-start gap-3">
                                <div className="flex items-center gap-2 text-[10px] font-black text-slate-300 uppercase tracking-widest bg-white/5 backdrop-blur-md px-4 py-2 rounded-2xl border border-white/10">
                                    <Fingerprint size={14} className="text-blue-400"/> {metaData.role}
                                </div>
                                <div className="flex items-center gap-2 text-[10px] font-black text-slate-300 uppercase tracking-widest bg-white/5 backdrop-blur-md px-4 py-2 rounded-2xl border border-white/10">
                                    <Calendar size={14} className="text-blue-400"/> Miembro desde {metaData.createdAt}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* FORMULARIOS EN GRID */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8">
                    
                    {/* CARD: DATOS PERSONALES */}
                    <div className="bg-white rounded-[2.5rem] p-6 md:p-8 shadow-sm border border-slate-100 group transition-all hover:shadow-xl hover:shadow-slate-200/50">
                        <div className="flex items-center gap-4 mb-8">
                            <div className="p-3 bg-slate-900 rounded-2xl text-white shadow-lg group-hover:scale-110 transition-transform">
                                <User size={24} />
                            </div>
                            <div>
                                <h3 className="text-lg font-black text-slate-900 uppercase tracking-tighter">Credenciales</h3>
                                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Acceso al sistema</p>
                            </div>
                        </div>
                        
                        <div className="space-y-5">
                            <div className="space-y-2">
                                <label className="text-[10px] font-black text-slate-400 uppercase ml-2 tracking-widest">Email de Contacto</label>
                                <div className="relative">
                                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
                                    <input 
                                        className="w-full bg-slate-50 border-2 border-transparent rounded-2xl py-4 pl-12 pr-4 text-slate-900 font-bold focus:bg-white focus:border-slate-900 transition-all outline-none" 
                                        value={userEmail} 
                                        onChange={e => setUserEmail(e.target.value)} 
                                    />
                                </div>
                            </div>
                            
                            <button 
                                onClick={() => handleUpdate('user')} 
                                disabled={updating.user}
                                className="w-full bg-slate-900 hover:bg-blue-600 text-white font-black py-4 rounded-2xl shadow-lg transition-all flex items-center justify-center gap-3 active:scale-95 disabled:opacity-50"
                            >
                                {updating.user ? <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : <Save size={18} />}
                                <span className="uppercase text-xs tracking-widest">Actualizar Email</span>
                            </button>
                        </div>
                    </div>

                    {/* CARD: EMPRESA */}
                    <div className="bg-white rounded-[2.5rem] p-6 md:p-8 shadow-sm border border-slate-100 group transition-all hover:shadow-xl hover:shadow-blue-200/30">
                        <div className="flex items-center gap-4 mb-8">
                            <div className="p-3 bg-blue-600 rounded-2xl text-white shadow-lg group-hover:scale-110 transition-transform shadow-blue-200">
                                <Building2 size={24} />
                            </div>
                            <div>
                                <h3 className="text-lg font-black text-slate-900 uppercase tracking-tighter">Información Fiscal</h3>
                                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Datos comerciales</p>
                            </div>
                        </div>

                        <div className="space-y-5">
                            <div className="space-y-2">
                                <label className="text-[10px] font-black text-slate-400 uppercase ml-2 tracking-widest">Nombre Comercial</label>
                                <div className="relative">
                                    <Globe className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
                                    <input 
                                        className="w-full bg-slate-50 border-2 border-transparent rounded-2xl py-4 pl-12 pr-4 text-slate-900 font-bold focus:bg-white focus:border-blue-600 transition-all outline-none" 
                                        value={factory.name} 
                                        onChange={e => setFactory({...factory, name: e.target.value})} 
                                        placeholder="Ej: Axsoft S.A." 
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-[10px] font-black text-slate-400 uppercase ml-2 tracking-widest">TAX ID / Identificación</label>
                                <div className="relative">
                                    <Hash className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
                                    <input 
                                        className="w-full bg-slate-50 border-2 border-transparent rounded-2xl py-4 pl-12 pr-4 text-slate-900 font-bold focus:bg-white focus:border-blue-600 transition-all outline-none" 
                                        value={factory.taxId} 
                                        onChange={e => setFactory({...factory, taxId: e.target.value})} 
                                        placeholder="RUT / CUIT / NIT"
                                    />
                                </div>
                            </div>

                            <button 
                                onClick={() => handleUpdate('factory')} 
                                disabled={updating.factory}
                                className="w-full bg-blue-600 hover:bg-slate-900 text-white font-black py-4 rounded-2xl shadow-xl shadow-blue-100 transition-all flex items-center justify-center gap-3 active:scale-95 disabled:opacity-50"
                            >
                                {updating.factory ? <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : <Save size={18} />}
                                <span className="uppercase text-xs tracking-widest">Guardar Cambios</span>
                            </button>
                        </div>
                    </div>
                </div>

              

               
            </div>
        </Layout>
    );
};

export default Perfil;