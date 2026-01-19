import React, { useState, useEffect, useCallback } from 'react'; // Agregamos useCallback
import Layout from '../components/Layout';
import api from '../api/axios';
import TASAS_CONFIG from './tasas.js'; 
import { 
    ShoppingCart, History, PlusCircle, ChevronRight, User, 
    ChevronLeft, Filter, Search // Nuevos iconos
} from 'lucide-react';

const Ventas = () => {
    const [ventas, setVentas] = useState([]);
    
    // --- NUEVOS ESTADOS PARA PAGINACIÓN Y FILTROS ---
    const [paginacion, setPaginacion] = useState({ paginaActual: 1, totalPaginas: 1 });
    const [filtros, setFiltros] = useState({
        categoria: '',
        metodoPago: '',
        pagado: '',
        fechaInicio: '',
        fechaFin: ''
    });

    const [tipoTarjeta, setTipoTarjeta] = useState('Debito/QR');
    const [formData, setFormData] = useState({
        descripcion: '',
        montoBruto: '',
        descuento: 0,
        montoNeto: 0,
        categoria: 'Frutas',
        cantidad: 1,
        unidadMedida: 'kg',
        metodoPago: 'Efectivo',
        esCredito: false,
        clienteNombre: '',
        comisionPorcentaje: 0,
        cuotas: 1,
        montoRealRecibido: 0
    });

    // --- CARGAR VENTAS CON FILTROS Y PAGINACIÓN ---
    const cargarVentas = useCallback(async (pagina = 1) => {
        try {
            const params = new URLSearchParams({
                pagina,
                limite: 10,
                ...filtros
            });

            const res = await api.get(`/ventas?${params.toString()}`);
            
            // Ahora la respuesta es un objeto con { ventas, totalPaginas, ... }
            setVentas(res.data.ventas);
            setPaginacion({
                paginaActual: res.data.paginaActual,
                totalPaginas: res.data.totalPaginas
            });
        } catch (error) {
            console.error("Error al obtener ventas", error);
        }
    }, [filtros]);

    useEffect(() => { 
        cargarVentas(); 
    }, [cargarVentas]);

    // Lógica de cálculos automáticos (Se mantiene igual)
    useEffect(() => {
        const bruto = Number(formData.montoBruto) || 0;
        const desc = Number(formData.descuento) || 0;
        const neto = bruto - desc;
        const comisionMonto = neto * (Number(formData.comisionPorcentaje) / 100);
        const real = neto - comisionMonto;

        setFormData(prev => ({ 
            ...prev, 
            montoNeto: neto,
            montoRealRecibido: real 
        }));
    }, [formData.montoBruto, formData.descuento, formData.comisionPorcentaje]);

    // Actualización de tasas (Se mantiene igual)
    useEffect(() => {
        if (formData.metodoPago === 'Tarjeta') {
            setFormData(prev => ({ 
                ...prev, 
                comisionPorcentaje: TASAS_CONFIG.Tarjeta[tipoTarjeta] || 0,
                cuotas: tipoTarjeta.includes('Cuotas') ? parseInt(tipoTarjeta.split(' ')[1]) : (tipoTarjeta === 'Naranja Z' ? 3 : 1)
            }));
        } else {
            setFormData(prev => ({ 
                ...prev, 
                comisionPorcentaje: TASAS_CONFIG[formData.metodoPago]?.porcentaje || 0,
                cuotas: 1
            }));
        }
    }, [formData.metodoPago, tipoTarjeta]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const neto = Number(formData.montoNeto);
            const comisionMonto = neto * (Number(formData.comisionPorcentaje) / 100);

            const dataAEnviar = {
                ...formData,
                montoBruto: Number(formData.montoBruto),
                descuento: Number(formData.descuento),
                montoNeto: neto,
                cantidad: Number(formData.cantidad),
                comisionPorcentaje: Number(formData.comisionPorcentaje),
                comisionMonto: comisionMonto,
                cuotas: Number(formData.cuotas),
                montoRealRecibido: Number(formData.montoRealRecibido),
                pagado: !formData.esCredito // Sincronizamos con el backend
            };

            await api.post('/ventas', dataAEnviar);
            alert("Venta registrada con éxito");
            
            setFormData({
                descripcion: '', montoBruto: '', descuento: 0, montoNeto: 0,
                categoria: 'Frutas', cantidad: 1, unidadMedida: 'kg',
                metodoPago: 'Efectivo', esCredito: false, clienteNombre: '',
                comisionPorcentaje: 0, cuotas: 1, montoRealRecibido: 0
            });
            cargarVentas();
        } catch (error) {
            alert("Error al registrar: " + (error.response?.data?.message || "Revisa los campos"));
        }
    };

    return (
        <Layout>
            <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">
                
                {/* FORMULARIO (Mantenido igual) */}
                <div className="xl:col-span-4">
                    <form onSubmit={handleSubmit} className="bg-white rounded-[2rem] shadow-xl border border-blue-200 overflow-hidden sticky top-8">
                        <div className="bg-blue-900 p-8 text-center text-white">
                            <h2 className="text-xl font-black uppercase tracking-tighter flex items-center justify-center gap-2">
                                <PlusCircle size={22} className="text-blue-400" /> Nueva Venta
                            </h2>
                        </div>
                        
                        <div className="p-8 space-y-5">
                            {/* Producto */}
                            <div className="space-y-1">
                                <label className="text-[10px] font-black text-blue-400 uppercase tracking-widest ml-1">Producto</label>
                                <div className="relative">
                                    <ShoppingCart className="absolute left-4 top-1/2 -translate-y-1/2 text-blue-300" size={18} />
                                    <input type="text" className="w-full bg-blue-50 border-2 border-blue-100 rounded-2xl py-4 pl-12 pr-4 font-bold outline-none focus:border-blue-900 transition-all"
                                        placeholder="Ej: Frutillas" value={formData.descripcion} onChange={e => setFormData({...formData, descripcion: e.target.value})} required />
                                </div>
                            </div>

                            {/* Categoría y Cantidad */}
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-1">
                                    <label className="text-[10px] font-black text-blue-400 uppercase tracking-widest ml-1">Categoría</label>
                                    <select className="w-full bg-blue-50 border-2 border-blue-100 rounded-2xl py-4 px-3 font-bold outline-none cursor-pointer" 
                                        value={formData.categoria} onChange={e => setFormData({...formData, categoria: e.target.value})}>
                                        <option value="Frutas">🍎 Frutas</option>
                                        <option value="Pollo">🍗 Pollo</option>
                                        <option value="Carne">🥩 Carne</option>
                                        <option value="Veggie">🥦 Veggie</option>
                                    </select>
                                </div>
                                <div className="space-y-1">
                                    <label className="text-[10px] font-black text-blue-400 uppercase tracking-widest ml-1">Cant. / Unidad</label>
                                    <div className="flex gap-2">
                                        <input type="number" step="0.1" className="w-1/2 bg-blue-50 border-2 border-blue-100 rounded-2xl py-4 px-3 font-black outline-none"
                                            value={formData.cantidad} onChange={e => setFormData({...formData, cantidad: e.target.value})} />
                                        <select className="w-1/2 bg-blue-50 border-2 border-blue-100 rounded-2xl py-4 px-2 font-bold text-xs outline-none cursor-pointer"
                                            value={formData.unidadMedida} onChange={e => setFormData({...formData, unidadMedida: e.target.value})}>
                                            <option value="kg">kg</option>
                                            <option value="unidades">un</option>
                                            <option value="porciones">porc.</option>
                                        </select>
                                    </div>
                                </div>
                            </div>

                            {/* Montos */}
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-1">
                                    <label className="text-[10px] font-black text-blue-400 uppercase tracking-widest ml-1">Bruto $</label>
                                    <input type="number" className="w-full bg-blue-50 border-2 border-blue-100 rounded-2xl py-4 px-4 font-black outline-none"
                                        value={formData.montoBruto} onChange={e => setFormData({...formData, montoBruto: e.target.value})} required />
                                </div>
                                <div className="space-y-1">
                                    <label className="text-[10px] font-black text-blue-400 uppercase tracking-widest ml-1">Dcto $</label>
                                    <input type="number" className="w-full bg-blue-50 border-2 border-blue-100 rounded-2xl py-4 px-4 font-bold text-red-500 outline-none"
                                        value={formData.descuento} onChange={e => setFormData({...formData, descuento: e.target.value})} />
                                </div>
                            </div>

                            {/* Pago y Sub-opciones */}
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-1">
                                    <label className="text-[10px] font-black text-blue-400 uppercase tracking-widest ml-1">Método</label>
                                    <select className="w-full bg-blue-50 border-2 border-blue-100 rounded-2xl py-4 px-3 font-bold outline-none cursor-pointer" 
                                        value={formData.metodoPago} onChange={e => setFormData({...formData, metodoPago: e.target.value})}>
                                        <option value="Efectivo">💵 Efectivo</option>
                                        <option value="Transferencia">📱 Transf.</option>
                                        <option value="Tarjeta">💳 Tarjeta</option>
                                    </select>
                                </div>
                                {formData.metodoPago === 'Tarjeta' ? (
                                    <div className="space-y-1">
                                        <label className="text-[10px] font-black text-blue-400 uppercase tracking-widest ml-1">Plan</label>
                                        <select className="w-full bg-blue-50 border-2 border-blue-100 rounded-2xl py-4 px-2 text-xs font-black uppercase outline-none cursor-pointer" 
                                            value={tipoTarjeta} onChange={e => setTipoTarjeta(e.target.value)}>
                                            {Object.keys(TASAS_CONFIG.Tarjeta).map(key => (
                                                <option key={key} value={key}>{key}</option>
                                            ))}
                                        </select>
                                    </div>
                                ) : (
                                    <div className="space-y-1">
                                        <label className="text-[10px] font-black text-blue-400 uppercase tracking-widest ml-1">¿A Crédito?</label>
                                        <button type="button" 
                                            onClick={() => setFormData({...formData, esCredito: !formData.esCredito})}
                                            className={`w-full py-4 rounded-2xl font-black text-[10px] uppercase transition-all border-2 ${formData.esCredito ? 'bg-red-50 border-red-200 text-red-600' : 'bg-blue-50 border-blue-100 text-blue-400'}`}>
                                            {formData.esCredito ? 'SÍ (DEUDA)' : 'NO (PAGADO)'}
                                        </button>
                                    </div>
                                )}
                            </div>

                            {formData.esCredito && (
                                <div className="space-y-1 animate-in fade-in slide-in-from-top-2">
                                    <label className="text-[10px] font-black text-red-400 uppercase tracking-widest ml-1">Nombre del Cliente</label>
                                    <div className="relative">
                                        <User className="absolute left-4 top-1/2 -translate-y-1/2 text-red-300" size={18} />
                                        <input type="text" className="w-full bg-red-50 border-2 border-red-100 rounded-2xl py-4 pl-12 pr-4 font-bold outline-none focus:border-red-500 transition-all text-red-900 placeholder:text-red-200"
                                            placeholder="¿Quién debe?" value={formData.clienteNombre} onChange={e => setFormData({...formData, clienteNombre: e.target.value})} required />
                                    </div>
                                </div>
                            )}

                            {/* Resumen Financiero */}
                            <div className="p-6 bg-blue-900 rounded-[1.5rem] shadow-2xl space-y-3">
                                <div className="flex justify-between items-center">
                                    <span className="text-[10px] font-black text-blue-400 uppercase italic">A cobrar cliente:</span>
                                    <span className="text-xl font-black text-white">${formData.montoNeto.toLocaleString()}</span>
                                </div>
                                {formData.comisionPorcentaje > 0 && (
                                    <>
                                        <div className="h-[1px] bg-blue-800 w-full" />
                                        <div className="flex justify-between items-center">
                                            <span className="text-[10px] font-black text-amber-500 uppercase">Comisión ({formData.comisionPorcentaje}%):</span>
                                            <span className="text-sm font-bold text-amber-500">-${(formData.montoNeto - formData.montoRealRecibido).toFixed(2)}</span>
                                        </div>
                                        <div className="flex justify-between items-center">
                                            <span className="text-[10px] font-black text-emerald-400 uppercase tracking-widest">Utilidad Real:</span>
                                            <span className="text-2xl font-black text-emerald-400">${formData.montoRealRecibido.toLocaleString()}</span>
                                        </div>
                                    </>
                                )}
                            </div>

                            <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-black py-5 rounded-2xl shadow-lg transition-all active:scale-95 uppercase tracking-widest flex items-center justify-center gap-2">
                                <PlusCircle size={20} /> Registrar Venta
                            </button>
                        </div>
                    </form>
                </div>

                {/* HISTORIAL (COL 8) - MODIFICADO CON FILTROS */}
                <div className="xl:col-span-8 space-y-6">
                    {/* BARRA DE FILTROS */}
                    <div className="bg-white p-6 rounded-[2rem] shadow-sm border border-blue-100 grid grid-cols-2 md:grid-cols-5 gap-4">
                        <div className="flex flex-col gap-1">
                            <label className="text-[9px] font-black text-blue-400 uppercase ml-2">Desde</label>
                            <input type="date" className="bg-blue-50 p-3 rounded-xl text-xs font-bold outline-none border border-transparent focus:border-blue-300" 
                                onChange={(e) => setFiltros({...filtros, fechaInicio: e.target.value})} />
                        </div>
                        <div className="flex flex-col gap-1">
                            <label className="text-[9px] font-black text-blue-400 uppercase ml-2">Hasta</label>
                            <input type="date" className="bg-blue-50 p-3 rounded-xl text-xs font-bold outline-none border border-transparent focus:border-blue-300" 
                                onChange={(e) => setFiltros({...filtros, fechaFin: e.target.value})} />
                        </div>
                        <div className="flex flex-col gap-1">
                            <label className="text-[9px] font-black text-blue-400 uppercase ml-2">Categoría</label>
                            <select className="bg-blue-50 p-3 rounded-xl text-xs font-bold outline-none" 
                                onChange={(e) => setFiltros({...filtros, categoria: e.target.value})}>
                                <option value="">Todas</option>
                                <option value="Frutas">Frutas</option>
                                <option value="Pollo">Pollo</option>
                                <option value="Carne">Carne</option>
                            </select>
                        </div>
                        <div className="flex flex-col gap-1">
                            <label className="text-[9px] font-black text-blue-400 uppercase ml-2">Estado</label>
                            <select className="bg-blue-50 p-3 rounded-xl text-xs font-bold outline-none" 
                                onChange={(e) => setFiltros({...filtros, pagado: e.target.value})}>
                                <option value="">Todos</option>
                                <option value="true">Pagado</option>
                                <option value="false">Deuda</option>
                            </select>
                        </div>
                        <div className="flex items-end">
                            <button onClick={() => cargarVentas(1)} className="w-full bg-blue-900 text-white p-3 rounded-xl font-black text-[10px] uppercase flex items-center justify-center gap-2 hover:bg-blue-800 transition-colors">
                                <Filter size={14}/> Filtrar
                            </button>
                        </div>
                    </div>

                    <div className="bg-white rounded-[2rem] shadow-sm border border-blue-200 overflow-hidden">
                        <div className="p-6 bg-blue-50 border-b border-blue-200 flex justify-between items-center">
                            <h3 className="font-black uppercase tracking-tighter text-blue-900 flex items-center gap-2">
                                <History size={18}/> Historial de Ventas
                            </h3>
                        </div>
                        <div className="overflow-x-auto">
                            <table className="w-full border-collapse">
                                <thead className="bg-blue-50/50">
                                    <tr>
                                        <th className="p-6 text-left text-[10px] font-black text-blue-400 uppercase tracking-widest">Operación</th>
                                        <th className="p-6 text-center text-[10px] font-black text-blue-400 uppercase tracking-widest">Método</th>
                                        <th className="p-6 text-right text-[10px] font-black text-blue-400 uppercase tracking-widest">Finanzas</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-blue-50">
                                    {ventas.map((v) => (
                                        <tr key={v._id} className="hover:bg-blue-50/50 transition-all group">
                                            <td className="p-6">
                                                <div className="font-black text-blue-900 flex items-center gap-2">
                                                    {v.categoria === 'Frutas' ? '🍎' : v.categoria === 'Pollo' ? '🍗' : v.categoria === 'Carne' ? '🥩' : '🥦'} 
                                                    {v.descripcion}
                                                </div>
                                                <div className="text-[11px] text-blue-400 font-bold uppercase mt-1">
                                                    {new Date(v.createdAt).toLocaleDateString()} • {v.cantidad} {v.unidadMedida}
                                                </div>
                                            </td>
                                            <td className="p-6 text-center">
                                                <div className="flex flex-col items-center gap-1">
                                                    <span className="px-4 py-1.5 rounded-full text-[10px] font-black uppercase border-2 bg-blue-50 border-blue-100 text-blue-600">
                                                        {v.metodoPago} {v.cuotas > 1 && `(${v.cuotas} c)`}
                                                    </span>
                                                    {!v.pagado && (
                                                        <span className="text-[9px] font-black text-red-500 uppercase italic">Debe: {v.clienteNombre}</span>
                                                    )}
                                                </div>
                                            </td>
                                            <td className="p-6 text-right">
                                                <div className="font-black text-blue-900 text-lg">${v.montoNeto.toLocaleString()}</div>
                                                <div className="text-[10px] font-black text-emerald-500 uppercase tracking-tighter flex items-center justify-end gap-1 mt-1">
                                                    <ChevronRight size={10}/> Real: ${v.montoRealRecibido.toLocaleString()}
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>

                        {/* CONTROLES DE PAGINACIÓN */}
                        <div className="p-6 bg-blue-50 border-t border-blue-100 flex justify-center items-center gap-4">
                            <button 
                                onClick={() => cargarVentas(paginacion.paginaActual - 1)}
                                disabled={paginacion.paginaActual === 1}
                                className="p-2 rounded-xl bg-white border border-blue-200 text-blue-900 disabled:opacity-30">
                                <ChevronLeft size={20} />
                            </button>
                            <span className="text-[10px] font-black text-blue-900 uppercase tracking-widest">
                                Página {paginacion.paginaActual} de {paginacion.totalPaginas}
                            </span>
                            <button 
                                onClick={() => cargarVentas(paginacion.paginaActual + 1)}
                                disabled={paginacion.paginaActual === paginacion.totalPaginas}
                                className="p-2 rounded-xl bg-white border border-blue-200 text-blue-900 disabled:opacity-30">
                                <ChevronRight size={20} />
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </Layout>
    );
};

export default Ventas;