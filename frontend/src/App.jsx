import React, { useState, useEffect } from 'react';
import { Storefront, List } from '@phosphor-icons/react';
import { getProductos, getClientes, getVentas, getUsuarios } from './api';
import Login from './components/Login';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import PuntoVenta from './components/PuntoVenta';
import Factura from './components/Factura';
import Gestion from './components/Gestion';

export default function App() {
  const [usuario, setUsuario] = useState(null);
  const [vista, setVista] = useState('dashboard');
  const [menuMovil, setMenuMovil] = useState(false);

  const [productos, setProductos] = useState([]);
  const [clientes, setClientes] = useState([]);
  const [ventas, setVentas] = useState([]);
  const [usuarios, setUsuarios] = useState([]);
  const [docActivo, setDocActivo] = useState(null);

  const cargarTodo = async () => {
    const [p, c, v, u] = await Promise.all([getProductos(), getClientes(), getVentas(), getUsuarios()]);
    setProductos(p.data);
    setClientes(c.data);
    setVentas(v.data);
    setUsuarios(u.data);
    if (v.data.length > 0 && !docActivo) setDocActivo(v.data[0]);
  };

  useEffect(() => {
    if (usuario) cargarTodo();
  }, [usuario]);

  if (!usuario) return <Login onLoginSuccess={setUsuario} />;

  return (
    <div className="w-full h-screen flex overflow-hidden">
      <Sidebar
        usuario={usuario}
        vista={vista}
        setVista={(v) => { setVista(v); setMenuMovil(false); }}
        onLogout={() => setUsuario(null)}
        abiertoMovil={menuMovil}
      />

      <main className="flex-1 flex flex-col h-full bg-slate-50 overflow-hidden relative">
        <header className="md:hidden h-16 bg-white border-b flex items-center px-4 justify-between shrink-0 shadow-sm no-print">
          <div className="flex items-center gap-2">
            <Storefront size={22} className="text-blue-600" />
            <span className="font-bold text-gray-800">POS</span>
          </div>
          <button onClick={() => setMenuMovil(!menuMovil)} className="p-2 text-gray-600 rounded-md bg-gray-100">
            <List size={20} />
          </button>
        </header>

        <div className="flex-1 overflow-y-auto p-4 md:p-8 no-scrollbar">
          {vista === 'dashboard' && (
            <Dashboard
              ventas={ventas}
              clientes={clientes}
              irAVenta={() => setVista('venta')}
              verFactura={(doc) => { setDocActivo(doc); setVista('factura'); }}
            />
          )}
          {vista === 'venta' && (
            <PuntoVenta
              productos={productos}
              clientes={clientes}
              onVentaCompletada={(nuevaVenta) => {
                setDocActivo(nuevaVenta);
                cargarTodo();
                setVista('factura');
              }}
            />
          )}
          {vista === 'factura' && (
            <Factura
              documento={docActivo}
              ventas={ventas}
              onSelectDoc={setDocActivo}
              onVolver={() => setVista('venta')}
            />
          )}
          {vista === 'gestion' && (
            <Gestion
              productos={productos}
              clientes={clientes}
              usuarios={usuarios}
              recargar={cargarTodo}
            />
          )}
        </div>
      </main>
    </div>
  );
}