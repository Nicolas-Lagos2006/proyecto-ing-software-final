import React, { useState } from 'react';
import { User, Package, MagnifyingGlass, Plus, Trash, CheckCircle } from '@phosphor-icons/react';
import { crearVenta } from '../api';

export default function PuntoVenta({ productos, clientes, onVentaCompletada }) {
  const [rut, setRut] = useState('');
  const [cliente, setCliente] = useState(null);
  const [nombreCliente, setNombreCliente] = useState('');
  const [prodId, setProdId] = useState('');
  const [cantidad, setCantidad] = useState(1);
  const [descuento, setDescuento] = useState(0);
  const [carrito, setCarrito] = useState([]);
  const [tipoDoc, setTipoDoc] = useState('BOLETA');
  const [procesando, setProcesando] = useState(false);

  const buscarCliente = () => {
    const encontrado = clientes.find(c => c.rut.toLowerCase().includes(rut.toLowerCase()));
    if (encontrado) {
      setCliente(encontrado);
      setNombreCliente(encontrado.nombre);
    } else {
      alert('Cliente no encontrado');
    }
  };

  const agregar = () => {
    const p = productos.find(item => item.id === parseInt(prodId));
    if (!p) return;
    if (p.stock < cantidad) return alert(`Stock insuficiente (${p.stock})`);

    const existe = carrito.find(i => i.producto_id === p.id);
    if (existe) {
      setCarrito(carrito.map(i => i.producto_id === p.id
        ? { ...i, cantidad: i.cantidad + Number(cantidad), subtotal: (i.cantidad + Number(cantidad)) * p.precio_unitario }
        : i
      ));
    } else {
      setCarrito([...carrito, { producto_id: p.id, nombre: p.nombre, precio_unitario: p.precio_unitario, cantidad: Number(cantidad), subtotal: p.precio_unitario * Number(cantidad) }]);
    }
  };

  const bruto = carrito.reduce((s, i) => s + i.subtotal, 0);
  const montoDesc = Math.round(bruto * (descuento / 100));
  const neto = Math.max(0, bruto - montoDesc);
  const iva = Math.round(neto * 0.19);
  const total = neto + iva;

  const confirmar = async () => {
    if (carrito.length === 0) return;
    setProcesando(true);
    try {
      const res = await crearVenta({
        tipo_documento: tipoDoc,
        cliente_id: cliente?.id || null,
        descuento_porcentaje: descuento,
        items: carrito.map(i => ({ producto_id: i.producto_id, cantidad: i.cantidad }))
      });
      setCarrito([]);
      onVentaCompletada(res.data);
    } catch (err) {
      alert(err.response?.data?.error || 'Error al registrar venta');
    } finally {
      setProcesando(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto h-full flex flex-col view-fade">
      <div className="mb-4">
        <h2 className="text-2xl font-bold text-gray-800">Punto de Venta</h2>
        <p className="text-gray-500 text-sm mt-1">Registra una nueva venta o emite factura</p>
      </div>

      <div className="flex flex-col lg:flex-row gap-6 flex-1 min-h-0">
        <div className="flex-1 flex flex-col gap-4 overflow-y-auto no-scrollbar pb-6">
          <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm">
            <h3 className="font-semibold text-gray-800 border-b pb-3 mb-4 flex items-center gap-2">
              <User size={18} className="text-blue-500" /> Datos del Cliente
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-gray-500 mb-1">RUT / Identificación</label>
                <div className="flex gap-2">
                  <input type="text" placeholder="Ej. 12.345.678-9" value={rut} onChange={e => setRut(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 outline-none text-sm" />
                  <button type="button" onClick={buscarCliente} className="bg-gray-100 hover:bg-gray-200 px-3 py-2 rounded-md border border-gray-300 text-gray-600">
                    <MagnifyingGlass size={16} />
                  </button>
                </div>
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-500 mb-1">Nombre / Razón Social</label>
                <input type="text" placeholder="Nombre completo" value={nombreCliente} onChange={e => setNombreCliente(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 outline-none text-sm" />
              </div>
            </div>
          </div>

          <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm flex-1">
            <h3 className="font-semibold text-gray-800 border-b pb-3 mb-4 flex items-center gap-2">
              <Package size={18} className="text-blue-500" /> Búsqueda de Productos
            </h3>
            <div className="flex gap-3 mb-6 items-end">
              <div className="flex-1">
                <label className="block text-xs font-medium text-gray-500 mb-1">Seleccionar producto</label>
                <select value={prodId} onChange={e => setProdId(e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm bg-white">
                  <option value="">-- Selecciona un producto --</option>
                  {productos.map(p => <option key={p.id} value={p.id}>{p.nombre} - ${p.precio_unitario.toLocaleString('es-CL')} (Stock: {p.stock})</option>)}
                </select>
              </div>
              <div className="w-24">
                <label className="block text-xs font-medium text-gray-500 mb-1">Cantidad</label>
                <input type="number" min="1" value={cantidad} onChange={e => setCantidad(e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm text-center" />
              </div>
              <button type="button" onClick={agregar} className="bg-blue-100 text-blue-700 hover:bg-blue-200 px-4 py-2 rounded-md font-medium text-sm flex items-center gap-2 h-10 border border-blue-200">
                <Plus size={16} /> Agregar
              </button>
            </div>

            <div className="border rounded-lg overflow-hidden border-gray-200">
              <table className="w-full text-left text-sm">
                <thead className="bg-gray-50 border-b border-gray-200 text-gray-500">
                  <tr>
                    <th className="px-4 py-2 font-medium">Producto</th>
                    <th className="px-4 py-2 font-medium text-center">Cant.</th>
                    <th className="px-4 py-2 font-medium text-right">Precio Unit.</th>
                    <th className="px-4 py-2 font-medium text-right">Subtotal</th>
                    <th className="px-4 py-2"></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {carrito.map(i => (
                    <tr key={i.producto_id}>
                      <td className="px-4 py-3 text-gray-800">{i.nombre}</td>
                      <td className="px-4 py-3 text-center">{i.cantidad}</td>
                      <td className="px-4 py-3 text-right text-gray-600">${i.precio_unitario.toLocaleString('es-CL')}</td>
                      <td className="px-4 py-3 text-right font-medium text-gray-800">${i.subtotal.toLocaleString('es-CL')}</td>
                      <td className="px-4 py-3 text-center">
                        <button onClick={() => setCarrito(carrito.filter(x => x.producto_id !== i.producto_id))} className="text-red-500 hover:text-red-700 p-1 bg-red-50 rounded"><Trash size={15} /></button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div className="w-full lg:w-80 flex flex-col gap-4 shrink-0 pb-6">
          <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm flex-1 flex flex-col">
            <h3 className="font-semibold text-gray-800 border-b pb-3 mb-4">Resumen del Pedido</h3>
            <div className="space-y-3 text-sm flex-1">
              <div className="flex justify-between text-gray-600"><span>Subtotal</span><span>${bruto.toLocaleString('es-CL')}</span></div>
              <div className="flex justify-between items-center text-gray-600">
                <span>Descuento (<input type="number" min="0" max="100" value={descuento} onChange={e => setDescuento(Number(e.target.value))} className="w-10 border rounded text-center text-xs" />%)</span>
                <span>-${montoDesc.toLocaleString('es-CL')}</span>
              </div>
              <div className="flex justify-between text-gray-600"><span>IVA (19%)</span><span>${iva.toLocaleString('es-CL')}</span></div>
            </div>
            <div className="border-t border-gray-200 mt-4 pt-4">
              <div className="flex justify-between items-end mb-6">
                <span className="text-gray-800 font-medium">TOTAL A PAGAR</span>
                <span className="text-2xl font-bold text-blue-600">${total.toLocaleString('es-CL')}</span>
              </div>
              <div className="grid grid-cols-2 gap-2 mb-6">
                {['BOLETA', 'FACTURA'].map(doc => (
                  <button key={doc} type="button" onClick={() => setTipoDoc(doc)}
                    className={`border rounded-md p-2 text-sm font-medium ${tipoDoc === doc ? 'bg-blue-50 border-blue-200 text-blue-800' : 'hover:bg-gray-50 text-gray-600'}`}>
                    {doc === 'BOLETA' ? 'Boleta' : 'Factura'}
                  </button>
                ))}
              </div>
              <button onClick={confirmar} disabled={procesando || carrito.length === 0}
                className="w-full bg-green-600 hover:bg-green-700 disabled:bg-gray-300 text-white font-medium py-3 rounded-lg shadow-md flex justify-center items-center gap-2">
                <CheckCircle size={20} /> {procesando ? 'Procesando...' : 'Confirmar Venta'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}