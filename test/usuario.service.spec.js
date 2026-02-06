// Autor: Rosario Chasi

import { buscarUsuarioPorCedula } from '../services/usuario.service.test.js';

describe('buscarUsuarioPorCedula', () => {

  it('debe retornar un usuario cuando la cédula existe', () => {
    const usuario = buscarUsuarioPorCedula('1724603996');
    expect(usuario).toBeDefined();
    expect(usuario.nombre).toBe('Mary Chasi');
  });

  it('debe retornar undefined cuando no existe', () => {
    const usuario = buscarUsuarioPorCedula('0000000000');
    expect(usuario).toBeUndefined();
  });

});

