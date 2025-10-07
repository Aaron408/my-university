if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js').then(reg => {
      console.log('Service Worker registrado:', reg.scope);
    }).catch(err => console.warn('Error registrando SW:', err));
  });
}

const menuToggle = document.getElementById('menu-toggle');
const sidebar = document.getElementById('sidebar');
menuToggle.addEventListener('click', () => sidebar.classList.toggle('open'));

// Ruteo simple
const content = document.getElementById('content');
function showHome(){
  content.innerHTML = `<h2>Bienvenido a Mi Universidad</h2><p>Esta PWA permite acceder a información básica aún sin conexión.</p>`;
}

async function showMaterias(){
  content.innerHTML = `<h2>Materias inscritas</h2><div id="materias" class="materias-list">Cargando...</div>`;
  try{
    const res = await fetch('/materias.json');
    const materias = await res.json();
    const list = document.getElementById('materias');
    list.innerHTML = '';
    materias.forEach(m => {
      const el = document.createElement('div');
      el.className = 'materia';
      el.innerHTML = `<h3>${m.codigo} - ${m.nombre}</h3><p>Profesor: ${m.profesor}</p>`;
      list.appendChild(el);
    });
  }catch(err){
    document.getElementById('materias').innerHTML = '<p>Error cargando materias (¿estás sin conexión?).</p>';
  }
}

function showHorarios(){
  content.innerHTML = `<h2>Horarios</h2><p>Próximamente.</p>`;
}

function showPerfil(){
  content.innerHTML = `<h2>Perfil</h2><p>Usuario: Estudiante Ejemplo</p>`;
}

// Manejar clicks en el menú
document.querySelectorAll('[data-route]').forEach(a => {
  a.addEventListener('click', (e) =>{
    e.preventDefault();
    const route = a.dataset.route;
    if(route === 'home') showHome();
    if(route === 'materias') showMaterias();
    if(route === 'horarios') showHorarios();
    if(route === 'perfil') showPerfil();
    // Cerrar sidebar en móvil
    sidebar.classList.remove('open');
  });
});

// Mostrar home por defecto
showHome();

/*
  Comentario: App Shell - Explicación

  - Elementos del App Shell que se mantienen siempre:
    * El encabezado (header) que contiene el título "Mi Universidad" y el botón del menú.
    * El menú lateral (aside/sidebar) con las opciones: Inicio, Materias, Horarios, Perfil.
    * El pie de página (footer) con "Universidad XYZ – 2025".
    * Los estilos y estructura base (CSS) que definen el diseño general.

  - Elementos que cambian dinámicamente:
    * El contenedor principal (`main#content`) donde se inyecta contenido según la ruta (lista de materias, horarios, perfil, etc.).
    * Los datos cargados desde `materias.json` (o desde la red/una API) que representan las materias inscritas.
*/