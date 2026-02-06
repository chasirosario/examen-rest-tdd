// Autor: Rosario Chasi


import usuarios from '../data/usuarios.test.js';

export function buscarUsuarioPorCedula(cedula) {
  return usuarios.find(u => u.cedula === cedula);
}
