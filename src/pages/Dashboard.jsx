import React, { useState, useEffect } from 'react';
import Layout from '../components/Layout';
import api from '../api/axios';
import { 
    TrendingUp, Percent, Apple, Beef, Leaf, 
    PiggyBank, BadgeDollarSign, ShoppingCart, 
    Zap, ArrowDownCircle, ArrowUpCircle, ReceiptText, ShieldCheck
} from 'lucide-react';

const Dashboard = () => {
    // 1. Obtener rol del usuario
    const user = JSON.parse(localStorage.getItem('user'));
    const isAdmin = user?.role === 'admin' || user?.role === 'socio';

    const [stats, setStats] = useState({
        totalVentasNetas: 0,
        totalComisiones: 0,
        beneficioVentas: 0,
        egresoTotal: 0,
        pagosRecurrentes: 0,
        balanceFinal: 0,
        cantidades: { Frutas: 0, Pollo: 0, Carne: 0, Veggie: 0 }
    });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchBalances = async () => {
            try {
                // Si no es admin, quizás solo necesites el endpoint de ventas para las cantidades
                const [resVentas, resGastos] = await Promise.all([
                    api.get('/ventas?limite=1000'),
                    isAdmin ? api.get('/gastos?limite=1000') : Promise.resolve({ data: { gastos: [] } })
                ]);

                const ventas = resVentas.data.ventas || [];
                let vNeto = 0, vComision = 0, vReal = 0;
                let c = { Frutas: 0, Pollo: 0, Carne: 0, Veggie: 0 };

                ventas.forEach(v => {
                    vNeto += Number(v.montoNeto) || 0;
                    vComision += Number(v.comisionMonto) || 0;
                    vReal += Number(v.montoRealRecibido) || 0;
                    if (c.hasOwnProperty(v.categoria)) {
                        c[v.categoria] += Number(v.cantidad) || 0;
                    }
                });

                const gastos = resGastos.data.gastos || [];
                let eTotal = 0, eRecurrente = 0;

                gastos.forEach(g => {
                    const montoGasto = Number(g.monto) || 0;
                    eTotal += montoGasto;
                    if (g.esRecurrente) eRecurrente += montoGasto;
                });

                setStats({
                    totalVentasNetas: vNeto,
                    totalComisiones: vComision,
                    beneficioVentas: vReal,
                    egresoTotal: eTotal,
                    pagosRecurrentes: eRecurrente,
                    balanceFinal: vReal - eTotal,
                    cantidades: c
                });
                setLoading(false);
            } catch (error) {
                console.error("Error en balance:", error);
                setLoading(false);
            }
        };
        fetchBalances();
    }, [isAdmin]);

    if (loading) return (
        <Layout>
            <div className="h-screen flex items-center justify-center bg-slate-50 font-black text-slate-400 animate-pulse tracking-widest text-xs">
                SINCRONIZANDO PANEL...
            </div>
        </Layout>
    );

    return (
        <Layout>
            <div className="space-y-8 pb-12">
                
                {/* BIENVENIDA DINÁMICA */}
                <div className="flex items-center justify-between bg-white p-6 rounded-[2rem] border border-slate-100">
                    <div>
                        <h1 className="text-xl font-black text-slate-900">Hola, {user?.email.split('@')[0]}</h1>
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                            {isAdmin ? 'Panel de Control Administrativo' : 'Panel de Operaciones y Ventas'}
                        </p>
                    </div>
                    {isAdmin && <ShieldCheck className="text-indigo-600" size={30} />}
                </div>

                {/* --- SECCIÓN SOLO PARA ADMINS --- */}
                {isAdmin && (
                    <>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <StatCard title="Ventas (Neto)" value={stats.totalVentasNetas} color="blue" icon={<ArrowUpCircle size={14}/>} />
                            <StatCard title="Comisiones" value={stats.totalComisiones} color="red" icon={<Percent size={14}/>} prefix="-" />
                            <div className="bg-emerald-500 p-8 rounded-[2.5rem] shadow-xl text-white relative overflow-hidden">
                                <div className="relative z-10">
                                    <p className="text-[10px] font-black uppercase mb-1">Utilidad de Ventas</p>
                                    <h3 className="text-4xl font-black">${stats.beneficioVentas.toLocaleString()}</h3>
                                </div>
                                <PiggyBank size={100} className="absolute -right-4 -bottom-4 opacity-20" />
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="bg-slate-900 p-8 rounded-[2.5rem] text-white flex justify-between items-center">
                                <div>
                                    <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">Gastos Totales (Mercadería)</p>
                                    <h3 className="text-4xl font-black text-orange-400">${stats.egresoTotal.toLocaleString()}</h3>
                                </div>
                                <ShoppingCart size={40} className="text-slate-800" />
                            </div>
                            <div className="bg-white p-8 rounded-[2.5rem] border-2 border-slate-900 flex justify-between items-center">
                                <div>
                                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Pagos Fijos (Luz/Red)</p>
                                    <h3 className="text-4xl font-black text-slate-900">${stats.pagosRecurrentes.toLocaleString()}</h3>
                                </div>
                                <Zap size={40} className="text-slate-200" />
                            </div>
                        </div>

                        <div className="bg-indigo-600 p-10 rounded-[3rem] text-white shadow-2xl text-center">
                            <p className="text-xs font-black uppercase tracking-[0.4em] mb-2">Caja Limpia Final</p>
                            <h2 className="text-6xl font-black">${stats.balanceFinal.toLocaleString()}</h2>
                        </div>
                    </>
                )}

                {/* --- SECCIÓN PARA TODOS (VENTAS Y STOCK) --- */}
                <div className="space-y-6">
                    <div className="flex items-center gap-4">
                        <h2 className="text-xs font-black text-slate-400 uppercase tracking-widest text-nowrap">Resumen de Inventario (KGs/UDS)</h2>
                        <div className="h-[1px] bg-slate-200 w-full"></div>
                    </div>
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                        <MiniCard icon={<Apple/>} label="KG Frutas" value={stats.cantidades.Frutas} color="red" />
                        <MiniCard icon={<TrendingUp/>} label="UDS Pollo" value={stats.cantidades.Pollo} color="orange" />
                        <MiniCard icon={<Beef/>} label="KG Carne" value={stats.cantidades.Carne} color="rose" />
                        <MiniCard icon={<Leaf/>} label="UDS Veggie" value={stats.cantidades.Veggie} color="emerald" />
                    </div>
                </div>

            </div>
        </Layout>
    );
};

// Componente auxiliar para tarjetas de Admin
const StatCard = ({ title, value, color, icon, prefix = "" }) => (
    <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100">
        <p className={`text-[10px] font-black uppercase tracking-widest mb-1 ${color === 'blue' ? 'text-blue-600' : 'text-red-500'}`}>{title}</p>
        <h3 className="text-3xl font-black text-slate-900">{prefix}${value.toLocaleString()}</h3>
        <div className="mt-4 flex items-center gap-2 text-slate-400 font-bold text-[10px] uppercase">
            {icon} Informativo
        </div>
    </div>
);

const MiniCard = ({ icon, label, value, color }) => {
    const colors = {
        red: "bg-red-50 text-red-500",
        orange: "bg-orange-50 text-orange-500",
        rose: "bg-rose-50 text-rose-900",
        emerald: "bg-emerald-50 text-emerald-600"
    };
    return (
        <div className="bg-white p-6 rounded-[2rem] border border-slate-100 shadow-sm transition-transform hover:scale-105">
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-3 ${colors[color]}`}>
                {icon}
            </div>
            <p className="text-2xl font-black text-slate-900">{value.toLocaleString()}</p>
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{label}</p>
        </div>
    );
};

export default Dashboard;