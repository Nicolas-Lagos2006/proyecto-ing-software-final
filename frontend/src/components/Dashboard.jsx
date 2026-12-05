import React from 'react';
import { PlusCircle, CurrencyDollar, ShoppingBag, Users } from '@phosphor-icons/react';

export default function Dashboard({ ventas, clientes, irAVenta, verFactura }) {
  const ingresos = ventas.reduce((sum, v) => sum + v.total, 0);

  return (
    <div className="max-w-6xl mx-auto view-fade">
      <div className="flex justify-between items-end mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Resumen General</h2>
          <p className="text-gray-500 text-sm mt-1">Estadísticas de ventas al día de hoy</p>
        </div>
        <button onClick={irAVenta} className="hidden sm:flex bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium items-center gap-2 shadow-sm">
          <PlusCircle size={18} /> Nueva Venta
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-green-100 text-green-600 flex items-center justify-center shrink-0"><CurrencyDollar size={26} /></div>
          <div>
            <p className="text-sm font-medium text-gray-500">Ingresos Totales</p>
            <p className="text-2xl font-bold text-gray-800">${ingresos.toLocaleString('es-CL')}</p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center shrink-0"><ShoppingBag size={26} /></div>
          <div>
            <p className="text-sm font-medium text-gray-500">Ventas Realizadas</p>
            <p className="text-2xl font-bold text-gray-800">{ventas.length}</p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-purple-100 text-purple-600 flex items-center justify-center shrink-0"><Users size={26} /></div>
          <div>
            <p className="text-sm font-medium text-gray-500">Clientes Registrados</p>
            <p className="text-2xl font-bold text-gray-800">{clientes.length}</p>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
          <h3 className="font-semibold text-gray-800">Últimas Transacciones</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-white text-xs uppercase tracking-wider text-gray-500 border-b border-gray-100">
                <th className="px-6 py-4 font-medium">Nº Boleta</th>
                <th className="px-6 py-4 font-medium">Cliente</th>
                <th className="px-6 py-4 font-medium">Fecha</th>
                <th className="px-6 py-4 font-medium text-right">Total</th>
                <th className="px-6 py-4 font-medium text-center">Estado</th>
              </tr>
            </thead>
            <tbody className="text-sm divide-y divide-gray-50">
              {ventas.map((v) => (
                <tr key={v.numero_documento} onClick={() => verFactura(v)} className="hover:bg-gray-50 cursor-pointer transition-colors">
                  <td className="px-6 py-4 text-blue-600 font-medium">#{String(v.numero_documento).padStart(5, '0')}</td>
                  <td className="px-6 py-4 text-gray-800">{v.cliente_nombre}</td>
                  <td className="px-6 py-4 text-gray-500">{new Date(v.fecha).toLocaleString('es-CL')}</td>
                  <td className="px-6 py-4 text-right font-medium text-gray-800">${v.total.toLocaleString('es-CL')}</td>
                  <td className="px-6 py-4 text-center">
                    <span className="bg-green-100 text-green-700 px-2 py-1 rounded-full text-xs font-medium">Completada</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}