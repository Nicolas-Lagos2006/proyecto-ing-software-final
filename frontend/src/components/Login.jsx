import React, { useState } from 'react';
import { Storefront, Envelope, LockKey, User, ArrowRight } from '@phosphor-icons/react';
import { loginUser, crearUsuario } from '../api';

export default function Login({ onLoginSuccess }) {
  const [modoRegistro, setModoRegistro] = useState(false);
  const [nombre, setNombre] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rol, setRol] = useState('Administrador');
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      if (modoRegistro) {
        const res = await crearUsuario({
          first_name: nombre,
          username: email,
          email,
          password,
          rol,
        });
        onLoginSuccess({
          id: res.data.id,
          nombre: res.data.first_name || res.data.username,
          email: res.data.email,
          rol: res.data.rol,
        });
      } else {
        const res = await loginUser({ username: email, password });
        onLoginSuccess(res.data);
      }
    } catch (err) {
      setError(err.response?.data?.error || 'Error al procesar. Revisa los datos o que el usuario no exista.');
    }
  };

  const entrarDirecto = () => {
    onLoginSuccess({
      id: 0,
      nombre: 'Nicolas Lagos',
      email: 'admin@empresa.com',
      rol: 'Administrador',
    });
  };

  return (
    <div className="w-full h-screen flex items-center justify-center bg-slate-900">
      <div className="bg-white p-8 rounded-xl shadow-2xl w-full max-w-md mx-4 view-fade">
        <div className="text-center mb-6">
          <div className="bg-blue-600 text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
            <Storefront size={32} />
          </div>
          <h1 className="text-2xl font-bold text-gray-800">Sistema POS</h1>
          <p className="text-gray-500 text-sm mt-1">
            {modoRegistro ? 'Crea tu cuenta para ingresar' : 'Inicia sesión para continuar'}
          </p>
        </div>

        {error && (
          <p className="mb-4 p-2.5 bg-red-50 text-red-600 text-xs rounded-lg border border-red-200">
            {error}
          </p>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {modoRegistro && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Nombre Completo</label>
              <div className="relative">
                <User size={18} className="absolute left-3 top-3 text-gray-400" />
                <input
                  type="text"
                  placeholder="Ej. Nicolas Lagos"
                  value={nombre}
                  onChange={(e) => setNombre(e.target.value)}
                  required
                  className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                />
              </div>
            </div>
          )}

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Correo Electrónico</label>
            <div className="relative">
              <Envelope size={18} className="absolute left-3 top-3 text-gray-400" />
              <input
                type="email"
                placeholder="correo@empresa.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Contraseña</label>
            <div className="relative">
              <LockKey size={18} className="absolute left-3 top-3 text-gray-400" />
              <input
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
              />
            </div>
          </div>

          {modoRegistro && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Rol</label>
              <select
                value={rol}
                onChange={(e) => setRol(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm bg-white"
              >
                <option value="Administrador">Administrador</option>
                <option value="Vendedor">Vendedor</option>
              </select>
            </div>
          )}

          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2.5 rounded-lg transition-colors shadow-md flex items-center justify-center gap-2"
          >
            <span>{modoRegistro ? 'Crear Usuario e Ingresar' : 'Ingresar al Sistema'}</span>
            <ArrowRight size={18} />
          </button>
        </form>

        <div className="mt-5 pt-4 border-t border-gray-100 flex flex-col gap-2 text-center text-sm">
          <button
            type="button"
            onClick={() => { setModoRegistro(!modoRegistro); setError(''); }}
            className="text-blue-600 hover:underline font-medium"
          >
            {modoRegistro ? '¿Ya tienes cuenta? Inicia sesión' : 'Crear nuevo usuario'}
          </button>

          <button
            type="button"
            onClick={entrarDirecto}
            className="text-gray-400 hover:text-gray-600 text-xs mt-1"
          >
            Pasar directo al sistema (Acceso rápido)
          </button>
        </div>
      </div>
    </div>
  );
}