// 1. Selección de elementos del DOM
const form = document.querySelector('#todo-form');
const input = document.querySelector('#task-input');
const taskList = document.querySelector('#task-list');
const counter = document.querySelector('#pending-count');
const template = document.querySelector('#task-template');

/**
 * Actualiza el contador consultando directamente al DOM
 */
const updateCounter = () => {
    // Buscamos cuántos checkboxes NO están marcados
    const pendingTasks = taskList.querySelectorAll('.task-checkbox:not(:checked)');
    counter.textContent = pendingTasks.length;
};

/**
 * Agregar Tarea
 */
form.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const taskValue = input.value.trim();

    // VALIDACIÓN: No permite vacíos ni solo espacios
    if (!taskValue) {
        alert("¡No puedes añadir una tarea vacía!");
        return;
    }

    // USO DE TEMPLATE: Clonamos la estructura
    const clone = template.content.cloneNode(true);
    
    // Inyectamos el texto de forma segura con textContent
    clone.querySelector('.task-text').textContent = taskValue;

    // Insertamos en la lista
    taskList.append(clone);

    // Limpiar y actualizar
    input.value = '';
    updateCounter();
});

/**
 * Delegación de Eventos: Un solo listener para toda la lista
 */
taskList.addEventListener('click', (e) => {
    const target = e.target;

    // Lógica para Eliminar
    if (target.classList.contains('delete-btn')) {
        target.closest('.task-item').remove();
        updateCounter();
    }

    // Lógica para Marcar Completada (Checkbox)
    if (target.classList.contains('task-checkbox')) {
        target.closest('.task-item').classList.toggle('completed');
        updateCounter();
    }
});