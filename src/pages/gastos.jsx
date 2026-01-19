import React, { useState, useEffect, useCallback } from 'react';
import Layout from '../components/Layout';
import api from '../api/axios';
import { 
    Receipt, Trash2, Zap, Droplets, Home, Globe, FileText, 
    Wrench, MoreHorizontal, Wallet, Calendar, Filter, ChevronLeft, ChevronRight
} from 'lucide-react';

const Gastos = () => {
    const [gastos, setGastos] = useState([]);
    const [paginacion, setPaginacion] = useState({ paginaActual: 1, totalPaginas: 1 });
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    
    const [filtros, setFiltros] = useState({
        categoria: '',
        metodoPago: '',
        esCredito: '',
        fechaInicio: '',
        fechaFin: ''
    });

    const [formData, setFormData] = useState({
        descripcion: '',
        categoria: 'Luz',
        monto: '',
        metodoPago: 'Efectivo',
        esCredito: false,
        esRecurrente: false
    });

    const categorias = [
        { name: 'Luz', icon: <Zap size={16} /> },
        { name: 'Agua', icon: <Droplets size={16} /> },
        { name: 'Alquiler', icon: <Home size={16} /> },
        { name: 'Internet', icon: <Globe size={16} /> },
        { name: 'Impuestos', icon: <FileText size={16} /> },
        { name: 'Mantenimiento', icon: <Wrench size={16} /> },
        { name: 'Frutas/Insumos', icon: <Receipt size={16} /> },
        { name: 'Otros', icon: <MoreHorizontal size={16} /> }
    ];

    const fetchGastos = useCallback(async (pagina = 1) => {
        setLoading(true);
        try {
            const params = { pagina, limite: 8 };
            Object.keys(filtros).forEach(key => {
                if (filtros[key] !== '') params[key] = filtros[key];
            });

            const res = await api.get('/gastos', { params });
            setGastos(res.data.gastos);
            setPaginacion({
                paginaActual: res.data.paginaActual,
                totalPaginas: res.data.totalPaginas
            });
        } catch (error) {
            console.error("Error al obtener gastos:", error);
        } finally {
            setLoading(false);
        }
    }, [filtros]);

    useEffect(() => { fetchGastos(); }, [fetchGastos]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSubmitting(true);
        try {
            await api.post('/gastos', {
                ...formData,
                monto: Number(formData.monto)
            });
            setFormData({ descripcion: '', categoria: 'Luz', monto: '', metodoPago: 'Efectivo', esRecurrente: false, esCredito: false });
            fetchGastos(1);
        } catch (error) {
            alert("Error al registrar el gasto");
        } finally {
            setSubmitting(false);
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm("¿Eliminar este gasto?")) return;
        try {
            await api.delete(`/gastos/${id}`);
            fetchGastos(paginacion.paginaActual);
        } catch (error) {
            alert("Error al eliminar");
        }
    };

    return (
        <Layout>
            {/* GRID PRINCIPAL: 1 col en móvil, 12 en desktop */}
            <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 md:gap-8 items-start">
                
                {/* FORMULARIO: Arriba en móvil, lateral sticky en desktop */}
                <div className="xl:col-span-4 w-full">
                    <div className="bg-white rounded-[2rem] md:rounded-[2.5rem] shadow-sm border border-slate-100 overflow-hidden sticky top-6">
                        <div className="bg-rose-500 p-6 md:p-8 text-white">
                            <h2 className="font-black uppercase tracking-tighter italic text-base md:text-lg leading-none">Nuevo Egreso</h2>
                            <p className="text-[8px] md:text-[9px] text-rose-100 uppercase mt-2 font-bold tracking-widest italic">Registra tus costos operativos</p>
                        </div>

                        <form onSubmit={handleSubmit} className="p-6 md:p-8 space-y-4 md:space-y-5">
                            <div className="space-y-1.5">
                                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Descripción</label>
                                <input className="w-full bg-slate-50 border-none rounded-2xl py-3.5 md:py-4 px-5 font-bold text-slate-700 outline-none focus:ring-2 focus:ring-rose-500 text-sm"
                                    placeholder="Ej: Pago de Luz local" value={formData.descripcion} onChange={(e) => setFormData({...formData, descripcion: e.target.value})} required />
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div className="space-y-1.5">
                                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Monto</label>
                                    <div className="relative">
                                        <span className="absolute left-4 top-1/2 -translate-y-1/2 font-black text-slate-300">$</span>
                                        <input type="number" className="w-full bg-slate-50 border-none rounded-2xl py-3.5 md:py-4 pl-8 pr-4 font-black text-slate-900 outline-none text-sm"
                                            value={formData.monto} onChange={(e) => setFormData({...formData, monto: e.target.value})} required />
                                    </div>
                                </div>
                                <div className="space-y-1.5">
                                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Categoría</label>
                                    <select className="w-full bg-slate-50 border-none rounded-2xl py-3.5 md:py-4 px-4 font-bold text-slate-600 outline-none cursor-pointer text-sm"
                                        value={formData.categoria} onChange={(e) => setFormData({...formData, categoria: e.target.value})}>
                                        {categorias.map(cat => <option key={cat.name} value={cat.name}>{cat.name}</option>)}
                                    </select>
                                </div>
                            </div>

                            <div className="pt-2">
                                <button type="button" onClick={() => setFormData({...formData, esCredito: !formData.esCredito})}
                                    className={`w-full py-4 rounded-2xl text-[10px] font-black uppercase transition-all border-2 ${formData.esCredito ? 'bg-amber-50 border-amber-200 text-amber-600 shadow-inner' : 'bg-slate-50 border-transparent text-slate-400'}`}>
                                    {formData.esCredito ? '⚠️ Deuda (Pendiente)' : '✅ Pagado al Contado'}
                                </button>
                            </div>

                            <button disabled={submitting} className="w-full bg-rose-500 hover:bg-black text-white font-black py-4 md:py-5 rounded-3xl shadow-xl transition-all active:scale-95 uppercase tracking-widest text-[10px] mt-2">
                                {submitting ? 'Procesando...' : 'Confirmar Gasto'}
                            </button>
                        </form>
                    </div>
                </div>

                {/* LISTADO Y FILTROS: Ocupa el resto del espacio */}
                <div className="xl:col-span-8 space-y-4 md:space-y-6 w-full">
                    
                    {/* BARRA DE FILTROS ADAPTATIVA */}
                    <div className="bg-white p-4 md:p-6 rounded-[2rem] md:rounded-[2.5rem] shadow-sm border border-slate-100">
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                            <select className="bg-slate-50 p-3 rounded-xl text-[9px] font-black uppercase outline-none border border-slate-100"
                                value={filtros.categoria} onChange={e => setFiltros({...filtros, categoria: e.target.value})}>
                                <option value="">Todas las Categorías</option>
                                {categorias.map(c => <option key={c.name} value={c.name}>{c.name}</option>)}
                            </select>
                            
                            <select className="bg-slate-50 p-3 rounded-xl text-[9px] font-black uppercase outline-none border border-slate-100"
                                value={filtros.esCredito} onChange={e => setFiltros({...filtros, esCredito: e.target.value})}>
                                <option value="">Cualquier Estado</option>
                                <option value="false">Pagados</option>
                                <option value="true">Deudas</option>
                            </select>

                            <div className="relative">
                                <Calendar size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                                <input type="date" className="w-full bg-slate-50 p-3 pl-9 rounded-xl text-[9px] font-black outline-none border border-slate-100" 
                                    value={filtros.fechaInicio} onChange={e => setFiltros({...filtros, fechaInicio: e.target.value})}/>
                            </div>

                            <button onClick={() => fetchGastos(1)} className="bg-slate-900 text-white rounded-xl font-black text-[9px] uppercase flex items-center justify-center gap-2 hover:bg-rose-500 transition-all py-3 sm:py-0">
                                <Filter size={14}/> Aplicar Filtros
                            </button>
                        </div>
                    </div>

                    {/* TABLA ADAPTATIVA */}
                    <div className="bg-white rounded-[2rem] md:rounded-[2.5rem] shadow-sm border border-slate-100 overflow-hidden">
                        <div className="overflow-x-auto">
                            <table className="w-full min-w-[600px]">
                                <tbody className="divide-y divide-slate-50">
                                    {loading ? (
                                        <tr><td className="p-20 text-center animate-pulse font-black text-slate-300 uppercase text-xs">Cargando registros...</td></tr>
                                    ) : gastos.map((g) => (
                                        <tr key={g._id} className="group hover:bg-slate-50/80 transition-all">
                                            <td className="p-5 md:p-8">
                                                <div className="flex items-center gap-4">
                                                    <div className={`w-10 h-10 md:w-12 md:h-12 rounded-2xl flex items-center justify-center shadow-sm shrink-0 ${g.esCredito ? 'bg-amber-50 text-amber-500' : 'bg-rose-50 text-rose-500'}`}>
                                                        {categorias.find(c => c.name === g.categoria)?.icon || <Receipt size={16}/>}
                                                    </div>
                                                    <div className="min-w-0">
                                                        <div className="font-black text-slate-800 uppercase tracking-tighter text-xs md:text-sm truncate">{g.descripcion}</div>
                                                        <div className="flex flex-wrap items-center gap-2 mt-1">
                                                            <span className="text-[8px] md:text-[9px] font-black text-slate-400 uppercase">{g.categoria}</span>
                                                            {g.esCredito && <span className="bg-amber-500 text-white text-[7px] px-2 py-0.5 rounded-md font-black uppercase italic animate-pulse">Deuda Pendiente</span>}
                                                        </div>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="p-5 md:p-8 text-right">
                                                <div className="font-black text-rose-600 text-base md:text-lg">-${g.monto.toLocaleString()}</div>
                                                <div className="text-[8px] md:text-[9px] font-bold text-slate-400 uppercase tracking-widest">
                                                    {new Date(g.fechaGasto).toLocaleDateString()}
                                                </div>
                                            </td>
                                            <td className="p-5 md:p-8 text-center w-16 md:w-20">
                                                <button onClick={() => handleDelete(g._id)} className="p-3 text-slate-200 hover:text-red-500 transition-colors hover:bg-red-50 rounded-xl">
                                                    <Trash2 size={18} />
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>

                        {/* PAGINACIÓN ADAPTATIVA */}
                        <div className="p-5 md:p-6 bg-slate-50/50 border-t border-slate-100 flex flex-col sm:flex-row justify-between items-center gap-4">
                            <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Página {paginacion.paginaActual} de {paginacion.totalPaginas}</span>
                            <div className="flex items-center gap-3 bg-white p-1 rounded-xl shadow-sm border border-slate-200">
                                <button disabled={paginacion.paginaActual === 1} onClick={() => fetchGastos(paginacion.paginaActual - 1)}
                                    className="p-2 text-slate-600 disabled:opacity-20 hover:bg-slate-50 rounded-lg transition-all">
                                    <ChevronLeft size={18} />
                                </button>
                                <div className="h-4 w-[1px] bg-slate-200 mx-1"></div>
                                <button disabled={paginacion.paginaActual === paginacion.totalPaginas} onClick={() => fetchGastos(paginacion.paginaActual + 1)}
                                    className="p-2 text-slate-600 disabled:opacity-20 hover:bg-slate-50 rounded-lg transition-all">
                                    <ChevronRight size={18} />
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </Layout>
    );
};

export default Gastos;