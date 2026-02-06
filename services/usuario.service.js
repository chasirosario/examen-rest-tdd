// services/usuario.service.js
// Lógica de negocio para usuarios
// Autor: Rosario Chasi

import usuarios from '../data/usuarios.js';

export function buscarUsuarioPorCedula(cedula) {
  return usuarios.find(u => u.cedula === cedula);
}
