const apiKey = 'a7ae8c8cdac4bb4ef5cb6923411865da'; // reemplázalo con tu clave real

async function buscarClima() {
  const ciudad = document.getElementById('ciudad').value.trim();
  if (!ciudad) return alert("Escribe una ciudad");

  const url = `https://api.openweathermap.org/data/2.5/weather?q=${ciudad}&appid=${apiKey}&units=metric&lang=es`;

  try {
    const respuesta = await fetch(url);
    if (!respuesta.ok) throw new Error('Ciudad no encontrada');

    const datos = await respuesta.json();
    document.getElementById('resultado').innerHTML = `
      <h2>${datos.name}, ${datos.sys.country}</h2>
      <p>Temperatura: ${datos.main.temp}°C</p>
      <p>Clima: ${datos.weather[0].description}</p>
    `;
  } catch (error) {
    document.getElementById('resultado').innerText = 'Error: ' + error.message;
  }
}