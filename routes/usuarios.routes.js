// Autor: Rosario Chasi

const express = require('express');
const router = express.Router();
const usuarios = require('../data/usuarios');

// GET: obtener usuario por cédula
router.get('/usuarios/:cedula', (req, res) => {
  const { cedula } = req.params;

  const usuario = usuarios.find(u => u.cedula === cedula);

  if (!usuario) {
    return res.status(404).json({
      mensaje: 'Usuario no encontrado'
    });
  }

  res.json(usuario);
});

module.exports = router;
