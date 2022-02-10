let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

function saveTasks() {
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

function addTask() {
    const input = document.getElementById('taskInput');
    const priority = document.getElementById('priority').value;
    if (!input.value.trim()) return;

    tasks.push({ id: Date.now(), text: input.value.trim(), priority, done: false });
    saveTasks();
    renderTasks();
    input.value = '';
}

function toggleTask(id) {
    tasks = tasks.map(t => t.id === id ? { ...t, done: !t.done } : t);
    saveTasks();
    renderTasks();
}

function deleteTask(id) {
    tasks = tasks.filter(t => t.id !== id);
    saveTasks();
    renderTasks();
}

function renderTasks() {
    const list = document.getElementById('taskList');
    list.innerHTML = tasks.map(t => `
        <li class="${t.done ? 'done' : ''} priority-${t.priority}">
            <span onclick="toggleTask(${t.id})">${t.text}</span>
            <button onclick="deleteTask(${t.id})">✕</button>
        </li>
    `).join('');
}

renderTasks();
