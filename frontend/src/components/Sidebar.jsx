import React from 'react';
import { Storefront, SquaresFour, ShoppingCart, Receipt, Package, SignOut } from '@phosphor-icons/react';

export default function Sidebar({ usuario, vista, setVista, onLogout, abiertoMovil }) {
  const menu = [
    { id: 'dashboard', label: 'Dashboard', icon: SquaresFour },
    { id: 'venta', label: 'Nueva Venta', icon: ShoppingCart },
    { id: 'factura', label: 'Facturas Emitidas', icon: Receipt },
    { id: 'gestion', label: 'Inventario y Usuarios', icon: Package },
  ];

  return (
    <aside className={`w-64 bg-slate-900 text-white flex flex-col h-full shadow-xl z-20 shrink-0 no-print ${abiertoMovil ? 'fixed inset-y-0 left-0 flex' : 'hidden md:flex'}`}>
      <div className="h-16 flex items-center px-6 border-b border-slate-800">
        <Storefront size={24} className="text-blue-400 mr-2" />
        <span className="font-bold text-lg tracking-wide">POS Admin</span>
      </div>

      <nav className="flex-1 px-4 py-6 space-y-2 overflow-y-auto no-scrollbar">
        <p className="px-2 text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Principal</p>
        {menu.map(({ id, label, icon: Icon }) => (
          <button key={id} onClick={() => setVista(id)}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors text-sm font-medium ${vista === id ? 'bg-slate-800 text-white' : 'text-slate-300 hover:bg-slate-800 hover:text-white'}`}>
            <Icon size={18} />
            <span>{label}</span>
          </button>
        ))}
      </nav>

      <div className="p-4 border-t border-slate-800">
        <div className="flex items-center gap-3 mb-4 px-2">
          <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center text-sm font-bold uppercase">
            {usuario.nombre.slice(0, 2)}
          </div>
          <div>
            <p className="text-sm font-medium">{usuario.nombre}</p>
            <p className="text-xs text-slate-400">{usuario.rol}</p>
          </div>
        </div>
        <button onClick={onLogout} className="w-full flex items-center justify-center gap-2 px-4 py-2 text-sm text-red-400 hover:bg-slate-800 hover:text-red-300 rounded-lg transition-colors">
          <SignOut size={16} />
          Cerrar Sesión
        </button>
      </div>
    </aside>
  );
}