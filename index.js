// Autor: Rosario Chasi

const express = require('express');
const app = express();

// Importar rutas
const usuariosRoutes = require('./routes/usuarios.routes');

// Puerto
const PORT = 3000;

// Middleware
app.use(express.json());
app.use(express.static('client'));
app.use('/api', usuariosRoutes);


// Usar rutas
app.use('/api', usuariosRoutes);

// Ruta raíz
app.get('/', (req, res) => {
  res.json({
    mensaje: 'Servidor REST funcionando correctamente'
  });
});

app.use(express.static('client'));

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`Servidor escuchando en http://localhost:${PORT}`);
});
