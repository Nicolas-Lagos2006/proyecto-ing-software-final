import React from 'react';
import { ArrowLeft, DownloadSimple, Printer, Storefront } from '@phosphor-icons/react';

export default function Factura({ documento, ventas, onSelectDoc, onVolver }) {
  if (!documento) {
    return <div className="max-w-3xl mx-auto bg-white p-8 rounded-xl text-center text-gray-500">No hay documentos emitidos todavía.</div>;
  }

  return (
    <div className="max-w-3xl mx-auto pb-10 view-fade">
      <div className="flex justify-between items-center mb-6 no-print">
        <button onClick={onVolver} className="text-gray-500 hover:text-gray-800 flex items-center gap-1 font-medium text-sm">
          <ArrowLeft size={16} /> Volver
        </button>
        <select value={documento.numero_documento} onChange={e => onSelectDoc(ventas.find(v => v.numero_documento === Number(e.target.value)))}
          className="px-3 py-2 bg-white border border-gray-300 rounded-lg text-sm">
          {ventas.map(v => <option key={v.numero_documento} value={v.numero_documento}>{v.tipo_documento} Nº {String(v.numero_documento).padStart(5, '0')}</option>)}
        </select>
        <div className="flex gap-3">
          <button onClick={() => window.print()} className="px-4 py-2 bg-white border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 flex items-center gap-2 shadow-sm text-sm font-medium">
            <DownloadSimple size={16} /> PDF
          </button>
          <button onClick={() => window.print()} className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center gap-2 shadow-sm text-sm font-medium">
            <Printer size={16} /> Imprimir
          </button>
        </div>
      </div>

      <div className="bg-white p-8 md:p-12 shadow-lg rounded-sm border-t-8 border-blue-600 mx-auto print:shadow-none print:border-none relative">
        <div className="absolute inset-0 flex items-center justify-center opacity-5 pointer-events-none">
          <Storefront size={280} />
        </div>

        <div className="flex justify-between items-start border-b border-gray-200 pb-8 mb-8 relative z-10">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center text-white"><Storefront size={24} /></div>
              <h1 className="text-2xl font-bold text-gray-800">Mi Empresa SpA</h1>
            </div>
            <p className="text-gray-500 text-sm">Av. Providencia 1234, Of 56, Santiago</p>
            <p className="text-gray-500 text-sm">contacto@miempresa.com</p>
          </div>
          <div className="text-right">
            <div className="border-2 border-red-500 text-red-500 p-3 rounded mb-4 inline-block text-center bg-white">
              <p className="font-bold text-sm tracking-widest uppercase">R.U.T.: 76.543.210-K</p>
              <p className="font-bold text-lg">{documento.tipo_documento === 'FACTURA' ? 'FACTURA ELECTRÓNICA' : 'BOLETA ELECTRÓNICA'}</p>
              <p className="font-bold text-xl">Nº {String(documento.numero_documento).padStart(5, '0')}</p>
            </div>
            <p className="text-gray-600 text-sm"><strong>Fecha:</strong> {new Date(documento.fecha).toLocaleDateString('es-CL')}</p>
          </div>
        </div>

        <div className="bg-gray-50 p-4 rounded-lg border border-gray-100 mb-8 relative z-10 grid grid-cols-2 gap-4 text-sm">
          <div><span className="text-gray-500 block">Señor(es):</span><span className="font-semibold">{documento.cliente_nombre}</span></div>
          <div><span className="text-gray-500 block">R.U.T.:</span><span>{documento.cliente_rut}</span></div>
        </div>

        <table className="w-full text-left text-sm border-collapse mb-8 relative z-10">
          <thead>
            <tr className="border-b-2 border-gray-800 text-gray-800">
              <th className="py-3">CÓDIGO</th>
              <th className="py-3">DESCRIPCIÓN</th>
              <th className="py-3 text-center">CANT.</th>
              <th className="py-3 text-right">P. UNITARIO</th>
              <th className="py-3 text-right">VALOR TOTAL</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {documento.detalles?.map((d, i) => (
              <tr key={i}>
                <td className="py-3 text-gray-500">{d.producto_codigo}</td>
                <td className="py-3 font-medium">{d.producto_nombre}</td>
                <td className="py-3 text-center">{d.cantidad}</td>
                <td className="py-3 text-right text-gray-600">${d.precio_unitario.toLocaleString('es-CL')}</td>
                <td className="py-3 text-right">${d.subtotal.toLocaleString('es-CL')}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="flex justify-end relative z-10">
          <div className="w-64 text-sm">
            <div className="flex justify-between py-2 border-b"><span>MONTO NETO:</span><span>${documento.monto_neto.toLocaleString('es-CL')}</span></div>
            <div className="flex justify-between py-2 border-b"><span>IVA (19%):</span><span>${documento.iva.toLocaleString('es-CL')}</span></div>
            <div className="flex justify-between py-3 text-lg font-bold border-b-2 border-gray-800"><span>TOTAL:</span><span>${documento.total.toLocaleString('es-CL')}</span></div>
          </div>
        </div>

        <div className="mt-12 text-center text-xs text-gray-400 border-t pt-4">
          Este documento es una representación impresa de un DTE.<br />Timbre Electrónico SII. Resolución 80 de 2014.
        </div>
      </div>
    </div>
  );
}