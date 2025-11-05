
const nuevaTareaInput = document.getElementById('nuevaTarea');
const agregarBtn = document.getElementById('agregarBtn');
const listaTareas = document.getElementById('listaTareas');

// Cargar tareas guardadas
let tareas = JSON.parse(localStorage.getItem('tareas')) || [];
renderizarTareas();

// Agregar tarea
agregarBtn.addEventListener('click', () => {
  const tareaTexto = nuevaTareaInput.value.trim();
  if(tareaTexto !== '') {
    tareas.push({ texto: tareaTexto, completada: false });
    guardarTareas();
    renderizarTareas();
    nuevaTareaInput.value = '';
  }
});

// Función para guardar tareas en localStorage
function guardarTareas() {
  localStorage.setItem('tareas', JSON.stringify(tareas));
}

// Renderizar tareas en la lista
function renderizarTareas() {
  listaTareas.innerHTML = '';
  tareas.forEach((tarea, index) => {
    const li = document.createElement('li');
    li.textContent = tarea.texto;
    if(tarea.completada) li.classList.add('completed');

    // Botón para marcar como completada
    li.addEventListener('click', () => {
      tareas[index].completada = !tareas[index].completada;
      guardarTareas();
      renderizarTareas();
    });

    // Botón eliminar
    const btnEliminar = document.createElement('button');
    btnEliminar.textContent = 'Eliminar';
    btnEliminar.addEventListener('click', (e) => {
      e.stopPropagation(); // Evita que se marque como completada al eliminar
      tareas.splice(index, 1);
      guardarTareas();
      renderizarTareas();
    });

    li.appendChild(btnEliminar);
    listaTareas.appendChild(li);
  });
}