import React, { useState, useEffect } from 'react';
import Layout from '../components/Layout';
import api from '../api/axios';
import { 
    PlusCircle, Package, Calendar, Store, Receipt, Wallet,
    ChevronLeft, ChevronRight, Filter, Search, X
} from 'lucide-react';

const Compras = () => {
    const [compras, setCompras] = useState([]);
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const [pagination, setPagination] = useState({ current: 1, total: 1 });
    
    const [filters, setFilters] = useState({
        page: 1,
        limit: 8,
        categoria: '',
        metodoPago: '',
        fechaInicio: '',
        fechaFin: ''
    });

    const [formData, setFormData] = useState({
        descripcion: '',
        categoria: 'Frutas',
        cantidad: '',
        unidadMedida: 'kg',
        montoTotal: '',
        proveedor: '',
        metodoPago: 'Transferencia'
    });

    const fetchCompras = async () => {
        setLoading(true);
        try {
            const params = new URLSearchParams();
            if (filters.page) params.append('page', filters.page);
            if (filters.limit) params.append('limit', filters.limit);
            if (filters.categoria) params.append('categoria', filters.categoria);
            if (filters.metodoPago) params.append('metodoPago', filters.metodoPago);
            if (filters.fechaInicio) params.append('fechaInicio', filters.fechaInicio);
            if (filters.fechaFin) params.append('fechaFin', filters.fechaFin);

            const res = await api.get(`/compras?${params.toString()}`);
            setCompras(res.data.compras);
            setPagination({
                current: res.data.paginaActual,
                total: res.data.totalPaginas
            });
        } catch (error) {
            console.error("Error al traer compras:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchCompras();
    }, [filters]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSubmitting(true);
        try {
            const dataToSave = {
                ...formData,
                cantidad: Number(formData.cantidad),
                montoTotal: Number(formData.montoTotal)
            };
            await api.post('/compras', dataToSave);
            setFormData({
                descripcion: '', categoria: 'Frutas', cantidad: '',
                unidadMedida: 'kg', montoTotal: '', proveedor: '',
                metodoPago: 'Transferencia'
            });
            if (filters.page !== 1) setFilters({...filters, page: 1});
            else fetchCompras();
        } catch (error) {
            alert("Error al registrar la compra");
        } finally {
            setSubmitting(false);
        }
    };

    const resetFilters = () => {
        setFilters({ page: 1, limit: 8, categoria: '', metodoPago: '', fechaInicio: '', fechaFin: '' });
    };

    return (
        <Layout>
            {/* Contenedor Principal Adaptativo */}
            <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 md:gap-8 items-start">
                
                {/* FORMULARIO: Arriba en móvil, lateral en Desktop */}
                <div className="xl:col-span-4 w-full">
                    <div className="bg-white rounded-[2rem] md:rounded-[2.5rem] shadow-sm border border-slate-100 overflow-hidden sticky top-6">
                        <div className="bg-blue-900 p-6 md:p-8 text-white">
                            <div className="flex items-center gap-3">
                                <div className="p-2 bg-white/20 rounded-lg backdrop-blur-md">
                                    <PlusCircle size={20} />
                                </div>
                                <h2 className="font-black uppercase tracking-tighter italic text-sm md:text-base">Nueva Compra</h2>
                            </div>
                        </div>

                        <form onSubmit={handleSubmit} className="p-6 md:p-8 space-y-4 md:space-y-5">
                            <div className="space-y-1.5">
                                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Descripción</label>
                                <input 
                                    className="w-full bg-slate-50 border-none rounded-2xl py-3.5 md:py-4 px-5 font-bold text-slate-700 outline-none focus:ring-2 focus:ring-blue-900 transition-all text-sm"
                                    placeholder="Ej: Cajón de Frutillas"
                                    value={formData.descripcion}
                                    onChange={(e) => setFormData({...formData, descripcion: e.target.value})}
                                    required
                                />
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div className="space-y-1.5">
                                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Monto Total</label>
                                    <div className="relative">
                                        <span className="absolute left-4 top-1/2 -translate-y-1/2 font-black text-slate-300">$</span>
                                        <input type="number" className="w-full bg-slate-50 border-none rounded-2xl py-3.5 md:py-4 pl-8 pr-4 font-black text-slate-900 outline-none text-sm"
                                            value={formData.montoTotal} onChange={(e) => setFormData({...formData, montoTotal: e.target.value})} required />
                                    </div>
                                </div>
                                <div className="space-y-1.5">
                                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Categoría</label>
                                    <select className="w-full bg-slate-50 border-none rounded-2xl py-3.5 md:py-4 px-4 font-bold text-slate-600 outline-none cursor-pointer appearance-none text-sm"
                                        value={formData.categoria} onChange={(e) => setFormData({...formData, categoria: e.target.value})}>
                                        <option value="Frutas">🍎 Frutas</option>
                                        <option value="Pollo">🍗 Pollo</option>
                                        <option value="Carne">🥩 Carne</option>
                                        <option value="Insumos">📦 Insumos</option>
                                    </select>
                                </div>
                            </div>

                            <div className="space-y-1.5">
                                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Proveedor</label>
                                <div className="relative">
                                    <Store size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" />
                                    <input className="w-full bg-slate-50 border-none rounded-2xl py-3.5 md:py-4 pl-12 pr-4 font-bold text-slate-700 outline-none text-sm"
                                        placeholder="Nombre del proveedor" value={formData.proveedor}
                                        onChange={(e) => setFormData({...formData, proveedor: e.target.value})} />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1 flex items-center gap-2">
                                    <Wallet size={12} /> Método de Pago
                                </label>
                                <div className="grid grid-cols-3 gap-2">
                                    {['Efectivo', 'Transferencia', 'Tarjeta'].map((m) => (
                                        <button key={m} type="button" onClick={() => setFormData({...formData, metodoPago: m})}
                                            className={`py-3 rounded-xl text-[9px] md:text-[10px] font-black uppercase transition-all ${formData.metodoPago === m ? 'bg-blue-900 text-white shadow-md' : 'bg-slate-100 text-slate-400'}`}>
                                            {m}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <button disabled={submitting} className={`w-full bg-blue-900 hover:bg-black text-white font-black py-4 md:py-5 rounded-3xl shadow-xl transition-all active:scale-95 uppercase tracking-widest text-[10px] mt-2 ${submitting ? 'opacity-50' : ''}`}>
                                {submitting ? 'Guardando...' : 'Confirmar Compra'}
                            </button>
                        </form>
                    </div>
                </div>

                {/* FILTROS Y TABLA: Abajo en móvil, lateral en Desktop */}
                <div className="xl:col-span-8 space-y-4 md:space-y-6 w-full">
                    
                    {/* Filtros Adaptativos */}
                    <div className="bg-white p-4 md:p-6 rounded-[2rem] md:rounded-[2.5rem] shadow-sm border border-slate-100">
                        <div className="flex flex-col lg:flex-row gap-4 items-center justify-between">
                            <div className="flex flex-wrap gap-2 md:gap-3 items-center w-full lg:w-auto justify-center md:justify-start">
                                <div className="flex items-center gap-2 bg-slate-50 px-3 py-2 rounded-xl border border-slate-100 w-full sm:w-auto">
                                    <Filter size={14} className="text-slate-400" />
                                    <select 
                                        className="bg-transparent border-none text-[10px] font-black text-slate-600 uppercase outline-none cursor-pointer w-full"
                                        value={filters.categoria}
                                        onChange={(e) => setFilters({...filters, categoria: e.target.value, page: 1})}
                                    >
                                        <option value="">Categorías</option>
                                        <option value="Frutas">Frutas</option>
                                        <option value="Pollo">Pollo</option>
                                        <option value="Insumos">Insumos</option>
                                    </select>
                                </div>

                                <div className="flex items-center gap-2 bg-slate-50 px-3 py-2 rounded-xl border border-slate-100 w-full sm:w-auto">
                                    <Calendar size={14} className="text-blue-900" />
                                    <input 
                                        type="date" 
                                        className="bg-transparent border-none text-[10px] font-black text-slate-600 outline-none"
                                        value={filters.fechaInicio}
                                        onChange={(e) => setFilters({...filters, fechaInicio: e.target.value, page: 1})}
                                    />
                                </div>
                            </div>

                            {/* Paginación Compacta */}
                            <div className="flex items-center gap-3 bg-slate-900 p-1.5 rounded-2xl self-center lg:self-auto">
                                <button 
                                    onClick={() => setFilters({...filters, page: filters.page - 1})}
                                    disabled={filters.page === 1}
                                    className="p-1.5 text-white disabled:opacity-20 hover:bg-white/10 rounded-lg"
                                >
                                    <ChevronLeft size={16} />
                                </button>
                                <span className="text-[9px] font-black text-white uppercase tracking-widest px-1">
                                    {pagination.current} / {pagination.total}
                                </span>
                                <button 
                                    onClick={() => setFilters({...filters, page: filters.page + 1})}
                                    disabled={filters.page >= pagination.total}
                                    className="p-1.5 text-white disabled:opacity-20 hover:bg-white/10 rounded-lg"
                                >
                                    <ChevronRight size={16} />
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Tabla con Scroll Horizontal */}
                    <div className="bg-white rounded-[2rem] md:rounded-[2.5rem] shadow-sm border border-slate-100 overflow-hidden">
                        <div className="overflow-x-auto">
                            <table className="w-full min-w-[500px]">
                                <thead>
                                    <tr className="text-[9px] md:text-[10px] font-black text-slate-400 uppercase tracking-widest border-b border-slate-50">
                                        <th className="p-6 md:p-8 text-left">Detalle</th>
                                        <th className="p-6 md:p-8 text-left">Pago</th>
                                        <th className="p-6 md:p-8 text-right">Monto</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-50">
                                    {loading ? (
                                        <tr><td colSpan="3" className="p-16 text-center animate-pulse text-slate-300 font-black uppercase text-xs">Cargando...</td></tr>
                                    ) : compras.map((c) => (
                                        <tr key={c._id} className="group hover:bg-slate-50/80 transition-all">
                                            <td className="p-5 md:p-8">
                                                <div className="flex items-center gap-3 md:gap-4">
                                                    <div className="w-8 h-8 md:w-10 md:h-10 bg-white border border-slate-100 rounded-lg md:rounded-xl flex items-center justify-center text-base md:text-lg">
                                                        {c.categoria === 'Frutas' ? '🍎' : c.categoria === 'Pollo' ? '🍗' : '📦'}
                                                    </div>
                                                    <div>
                                                        <div className="font-black text-slate-800 text-xs md:text-sm">{c.descripcion}</div>
                                                        <div className="text-[9px] font-bold text-slate-400 uppercase">{c.proveedor}</div>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="p-5 md:p-8">
                                                <span className="px-2 py-0.5 md:px-3 md:py-1 bg-blue-50 text-blue-900 rounded-full text-[8px] md:text-[9px] font-black uppercase tracking-wider">
                                                    {c.metodoPago}
                                                </span>
                                            </td>
                                            <td className="p-5 md:p-8 text-right">
                                                <div className="font-black text-slate-900 text-base md:text-lg">${c.montoTotal.toLocaleString()}</div>
                                                <div className="text-[8px] font-black text-slate-300 uppercase italic">Registro</div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>
        </Layout>
    );
};

export default Compras;