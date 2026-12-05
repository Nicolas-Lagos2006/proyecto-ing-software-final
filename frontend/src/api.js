import axios from 'axios';

const API = axios.create({
  baseURL: 'http://127.0.0.1:8000/api/',
});

//Autenticación
export const loginUser = (credentials) => API.post('login/', credentials);

//Productos e Inventario
export const getProductos = () => API.get('productos/');
export const crearProducto = (data) => API.post('productos/', data);
export const actualizarProducto = (id, data) => API.patch(`productos/${id}/`, data);
export const eliminarProducto = (id) => API.delete(`productos/${id}/`);

//Clientes
export const getClientes = () => API.get('clientes/');
export const crearCliente = (data) => API.post('clientes/', data);
export const eliminarCliente = (id) => API.delete(`clientes/${id}/`);

//Ventas y Facturacion
export const getVentas = () => API.get('ventas/');
export const crearVenta = (ventaData) => API.post('ventas/', ventaData);

//Usuarios del Sistema
export const getUsuarios = () => API.get('usuarios/');
export const crearUsuario = (data) => API.post('usuarios/', data);
export const eliminarUsuario = (id) => API.delete(`usuarios/${id}/`);

export default API;