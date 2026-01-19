import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { 
    LayoutDashboard, ShoppingCart, Users, 
    UserCircle, LogOut, ChevronRight, Menu, X,
    Wallet, Receipt, Settings
} from 'lucide-react';

const Layout = ({ children }) => {
    const navigate = useNavigate();
    const location = useLocation();
    const { logout, user } = useAuth();
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    useEffect(() => {
        setIsMenuOpen(false);
    }, [location.pathname]);

    // Configuración de rutas para evitar repetición de código
    const menuItems = [
        { path: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
        { path: '/ventas', label: 'Ventas', icon: Wallet },
        { path: '/compras', label: 'Compras', icon: ShoppingCart },
        { path: '/gastos', label: 'Gastos fijos', icon: Receipt },
    ];

    const isActive = (path) => location.pathname === path;

    return (
        <div className="flex flex-col md:flex-row h-screen bg-[#F8FAFC] font-sans overflow-hidden">
            
            {/* MOBILE HEADER */}
            <div className="md:hidden bg-slate-900 text-white p-4 flex justify-between items-center z-[100] border-b border-slate-800">
                <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center font-black text-lg shadow-lg shadow-blue-600/20">A</div>
                    <span className="font-black tracking-tighter uppercase text-xs">Axsoft</span>
                </div>
                <button 
                    onClick={() => setIsMenuOpen(!isMenuOpen)} 
                    className="p-2 bg-slate-800 rounded-xl text-blue-400 active:scale-90 transition-transform"
                >
                    {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
                </button>
            </div>

            {/* MOBILE OVERLAY */}
            {isMenuOpen && (
                <div 
                    className="fixed inset-0 bg-slate-950/60 backdrop-blur-sm z-[80] md:hidden transition-opacity duration-300"
                    onClick={() => setIsMenuOpen(false)}
                />
            )}

            {/* SIDEBAR */}
            <aside className={`
                fixed md:relative inset-y-0 left-0 z-[90] w-[280px] md:w-72 bg-slate-900 text-white flex flex-col transition-all duration-300 ease-out transform
                ${isMenuOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
            `}>
                
                {/* LOGO (Desktop) */}
                <div className="p-8 hidden md:block">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center font-black text-xl rotate-3 shadow-xl shadow-blue-600/40">A</div>
                        <div>
                            <h1 className="text-xl font-black tracking-tighter leading-none">AXSOFT</h1>
                            <p className="text-[9px] text-slate-500 uppercase tracking-[0.2em] font-bold mt-1">Cloud Manager</p>
                        </div>
                    </div>
                </div>

                {/* NAV LIST */}
                <nav className="flex-grow px-4 space-y-1.5 overflow-y-auto custom-scrollbar mt-4 md:mt-0">
                    <p className="text-[10px] font-black text-slate-600 uppercase px-4 mb-4 tracking-widest">Navegación</p>
                    
                    {menuItems.map((item) => (
                        <button 
                            key={item.path}
                            onClick={() => navigate(item.path)} 
                            className={`flex items-center justify-between w-full p-4 md:p-3.5 rounded-2xl transition-all duration-200 group 
                                ${isActive(item.path) 
                                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/20 scale-[1.02]' 
                                    : 'text-slate-400 hover:bg-slate-800/50 hover:text-white'}`}
                        >
                            <div className="flex items-center space-x-3">
                                <item.icon size={20} className={isActive(item.path) ? 'opacity-100' : 'opacity-70 group-hover:opacity-100'} />
                                <span className="font-bold text-sm">{item.label}</span>
                            </div>
                            <ChevronRight size={14} className={`transition-all duration-300 ${isActive(item.path) ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-2'}`} />
                        </button>
                    ))}

                    {/* SECCIÓN ADMIN */}
                    {user?.role === 'admin' && (
                        <>
                            <div className="pt-6 pb-2">
                                <p className="text-[10px] font-black text-slate-600 uppercase px-4 tracking-widest">Administración</p>
                            </div>
                            <button 
                                onClick={() => navigate('/usuarios')} 
                                className={`flex items-center justify-between w-full p-4 md:p-3.5 rounded-2xl transition-all duration-200 group ${isActive('/usuarios') ? 'bg-blue-600 text-white' : 'text-slate-400 hover:bg-slate-800/50'}`}
                            >
                                <div className="flex items-center space-x-3">
                                    <Users size={20} />
                                    <span className="font-bold text-sm">Empleados</span>
                                </div>
                                <ChevronRight size={14} className={isActive('/usuarios') ? 'opacity-100' : 'opacity-0'} />
                            </button>

                            <button 
                                onClick={() => navigate('/perfil')} 
                                className={`flex items-center justify-between w-full p-4 md:p-3.5 rounded-2xl transition-all duration-200 group ${isActive('/perfil') ? 'bg-blue-600 text-white' : 'text-slate-400 hover:bg-slate-800/50'}`}
                            >
                                <div className="flex items-center space-x-3">
                                    <Users size={20} />
                                    <span className="font-bold text-sm">Mi perfil</span>
                                </div>
                                <ChevronRight size={14} className={isActive('/usuarios') ? 'opacity-100' : 'opacity-0'} />
                            </button>
                        </>
                    )}
                </nav>

                {/* USER CARD (FOOTER) */}
                <div className="p-4 bg-slate-950/40 m-4 rounded-[2rem] border border-slate-800/50 mt-auto">
                    <div className="flex items-center space-x-3 mb-4 px-2">
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-slate-700 to-slate-800 flex items-center justify-center font-black text-blue-400 border border-slate-700 uppercase shadow-lg">
                            {user?.email?.charAt(0)}
                        </div>
                        <div className="overflow-hidden">
                            <p className="text-xs font-black truncate text-white tracking-tight">
                                {user?.email?.split('@')[0]}
                            </p>
                            <div className="flex items-center gap-1.5">
                                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                                <p className="text-[9px] text-slate-500 font-black uppercase tracking-widest">{user?.role}</p>
                            </div>
                        </div>
                    </div>
                    <button 
                        onClick={logout} 
                        className="flex items-center justify-center space-x-2 w-full p-3 bg-slate-800 hover:bg-red-500 text-slate-400 hover:text-white rounded-xl transition-all duration-300 text-[10px] font-black uppercase tracking-widest"
                    >
                        <LogOut size={14} />
                        <span>Salir</span>
                    </button>
                </div>
            </aside>

            {/* MAIN CONTENT */}
            <main className="flex-1 h-full overflow-y-auto bg-[#F8FAFC] custom-scrollbar relative">
                <div className="p-4 md:p-10 max-w-[1400px] mx-auto min-h-full flex flex-col">
                    {children}
                    
                    <footer className="mt-auto pt-10 pb-4 flex flex-col md:flex-row justify-between items-center gap-2">
                        <p className="text-[9px] font-black text-slate-300 uppercase tracking-[0.4em]">Axsoft Cloud v1.0</p>
                        <div className="flex gap-4">
                             <span className="text-[9px] font-bold text-slate-300 uppercase tracking-widest">Sistema Activo</span>
                        </div>
                    </footer>
                </div>
            </main>

            <style dangerouslySetInnerHTML={{ __html: `
                .custom-scrollbar::-webkit-scrollbar { width: 5px; }
                .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
                .custom-scrollbar::-webkit-scrollbar-thumb { background: #cbd5e1; border-radius: 10px; }
                .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: #94a3b8; }
                
                @media (min-width: 768px) {
                    .custom-scrollbar::-webkit-scrollbar-thumb { background: #334155; }
                }
            `}} />
        </div>
    );
};

export default Layout;