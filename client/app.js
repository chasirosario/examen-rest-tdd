// Autor: Rosario Chasi

async function consultarUsuario() {
  const cedula = document.getElementById('cedula').value;
  const resultado = document.getElementById('resultado');

  try {
    const response = await fetch(`http://localhost:3000/api/usuarios/${cedula}`);
    const data = await response.json();

    resultado.textContent = JSON.stringify(data, null, 2);
  } catch (error) {
    resultado.textContent = 'Error al consumir el servicio';
  }
}
