async function cargarFotos() {
  try {
    const respuesta = await fetch('https://jsonplaceholder.typicode.com/photos?_limit=10');
    const fotos = await respuesta.json();

    const galeria = document.getElementById('galeria');
    fotos.forEach(foto => {
      const div = document.createElement('div');
      div.className = 'foto';
      div.innerHTML = `
        <img src="${foto.url}" alt="${foto.title}">
        <p>${foto.title}</p>
      `;
      galeria.appendChild(div);
    });
  } catch (error) {
    console.error('Error al cargar fotos:', error);
  }
}

cargarFotos();