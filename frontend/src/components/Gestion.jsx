import React, { useState } from 'react';
import { crearProducto, crearCliente, crearUsuario } from '../api';

export default function Gestion({ productos, clientes, usuarios, recargar }) {
  const [tab, setTab] = useState('productos');
  const [prod, setProd] = useState({ nombre: '', precio_unitario: '', stock: '' });
  const [cli, setCli] = useState({ rut: '', nombre: '' });
  const [user, setUser] = useState({ first_name: '', username: '', email: '', password: '', rol: 'Vendedor' });

  const guardarProd = async (e) => {
    e.preventDefault();
    await crearProducto({ ...prod, precio_unitario: Number(prod.precio_unitario), stock: Number(prod.stock) });
    setProd({ nombre: '', precio_unitario: '', stock: '' });
    recargar();
  };

  const guardarCli = async (e) => {
    e.preventDefault();
    await crearCliente(cli);
    setCli({ rut: '', nombre: '' });
    recargar();
  };

  const guardarUser = async (e) => {
    e.preventDefault();
    await crearUsuario(user);
    setUser({ first_name: '', username: '', email: '', password: '', rol: 'Vendedor' });
    recargar();
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6 view-fade">
      <div className="flex gap-2 border-b border-gray-200 pb-3">
        {[['productos', 'Productos'], ['clientes', 'Clientes'], ['usuarios', 'Usuarios']].map(([key, label]) => (
          <button key={key} onClick={() => setTab(key)}
            className={`px-4 py-2 rounded-lg text-sm font-medium ${tab === key ? 'bg-blue-600 text-white' : 'bg-white text-gray-600 border'}`}>
            {label}
          </button>
        ))}
      </div>

      {tab === 'productos' && (
        <div className="space-y-4">
          <form onSubmit={guardarProd} className="bg-white p-4 rounded-xl border flex flex-wrap gap-3">
            <input required placeholder="Nombre producto" value={prod.nombre} onChange={e => setProd({ ...prod, nombre: e.target.value })} className="border px-3 py-2 rounded text-sm flex-1" />
            <input required type="number" placeholder="Precio" value={prod.precio_unitario} onChange={e => setProd({ ...prod, precio_unitario: e.target.value })} className="border px-3 py-2 rounded text-sm w-32" />
            <input required type="number" placeholder="Stock" value={prod.stock} onChange={e => setProd({ ...prod, stock: e.target.value })} className="border px-3 py-2 rounded text-sm w-24" />
            <button className="bg-blue-600 text-white px-4 py-2 rounded text-sm font-medium">Agregar Producto</button>
          </form>
          <div className="bg-white rounded-xl border overflow-hidden">
            <table className="w-full text-sm text-left">
              <thead className="bg-gray-50 border-b"><tr><th className="p-4">Nombre</th><th className="p-4 text-right">Precio</th><th className="p-4 text-center">Stock</th></tr></thead>
              <tbody className="divide-y">{productos.map(p => <tr key={p.id}><td className="p-4">{p.nombre}</td><td className="p-4 text-right">${p.precio_unitario.toLocaleString('es-CL')}</td><td className="p-4 text-center">{p.stock}</td></tr>)}</tbody>
            </table>
          </div>
        </div>
      )}

      {tab === 'clientes' && (
        <div className="space-y-4">
          <form onSubmit={guardarCli} className="bg-white p-4 rounded-xl border flex flex-wrap gap-3">
            <input required placeholder="RUT (77.123.456-7)" value={cli.rut} onChange={e => setCli({ ...cli, rut: e.target.value })} className="border px-3 py-2 rounded text-sm w-48" />
            <input required placeholder="Nombre o Empresa" value={cli.nombre} onChange={e => setCli({ ...cli, nombre: e.target.value })} className="border px-3 py-2 rounded text-sm flex-1" />
            <button className="bg-blue-600 text-white px-4 py-2 rounded text-sm font-medium">Agregar Cliente</button>
          </form>
          <div className="bg-white rounded-xl border overflow-hidden">
            <table className="w-full text-sm text-left">
              <thead className="bg-gray-50 border-b"><tr><th className="p-4">RUT</th><th className="p-4">Nombre</th></tr></thead>
              <tbody className="divide-y">{clientes.map(c => <tr key={c.id}><td className="p-4 text-blue-600">{c.rut}</td><td className="p-4">{c.nombre}</td></tr>)}</tbody>
            </table>
          </div>
        </div>
      )}

      {tab === 'usuarios' && (
        <div className="space-y-4">
          <form onSubmit={guardarUser} className="bg-white p-4 rounded-xl border flex flex-wrap gap-3">
            <input required placeholder="Nombre" value={user.first_name} onChange={e => setUser({ ...user, first_name: e.target.value })} className="border px-3 py-2 rounded text-sm" />
            <input required placeholder="Usuario" value={user.username} onChange={e => setUser({ ...user, username: e.target.value })} className="border px-3 py-2 rounded text-sm" />
            <input required type="email" placeholder="Correo" value={user.email} onChange={e => setUser({ ...user, email: e.target.value })} className="border px-3 py-2 rounded text-sm" />
            <input required type="password" placeholder="Contraseña" value={user.password} onChange={e => setUser({ ...user, password: e.target.value })} className="border px-3 py-2 rounded text-sm" />
            <select value={user.rol} onChange={e => setUser({ ...user, rol: e.target.value })} className="border px-3 py-2 rounded text-sm bg-white">
              <option value="Vendedor">Vendedor</option>
              <option value="Administrador">Administrador</option>
            </select>
            <button className="bg-blue-600 text-white px-4 py-2 rounded text-sm font-medium">Crear Usuario</button>
          </form>
          <div className="bg-white rounded-xl border overflow-hidden">
            <table className="w-full text-sm text-left">
              <thead className="bg-gray-50 border-b"><tr><th className="p-4">Nombre</th><th className="p-4">Correo</th><th className="p-4">Rol</th></tr></thead>
              <tbody className="divide-y">{usuarios.map(u => <tr key={u.id}><td className="p-4">{u.first_name || u.username}</td><td className="p-4">{u.email}</td><td className="p-4">{u.rol}</td></tr>)}</tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}