// Register Service Worker
if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('sw.js')
        .then(reg => console.log('Service Worker registered'))
        .catch(err => console.log('Service Worker registration failed:', err));
}

// Install Button Logic
let deferredPrompt;
const installBtn = document.getElementById('installBtn');

window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredPrompt = e;
    installBtn.style.display = 'block';
});

installBtn.addEventListener('click', async () => {
    if (deferredPrompt) {
        deferredPrompt.prompt();
        const { outcome } = await deferredPrompt.userChoice;
        console.log(`User response to the install prompt: ${outcome}`);
        deferredPrompt = null;
        installBtn.style.display = 'none';
    }
});

window.addEventListener('appinstalled', () => {
    console.log('PWA was installed');
});

// Online/Offline Status
const statusEl = document.getElementById('status');

window.addEventListener('online', () => {
    statusEl.textContent = 'Online';
    statusEl.classList.remove('offline');
});

window.addEventListener('offline', () => {
    statusEl.textContent = 'Offline';
    statusEl.classList.add('offline');
});

// Todo App Logic
const todoInput = document.getElementById('todoInput');
const addBtn = document.getElementById('addBtn');
const todoList = document.getElementById('todoList');

// Load todos from localStorage
function loadTodos() {
    const todos = JSON.parse(localStorage.getItem('todos')) || [];
    todos.forEach(todo => renderTodo(todo.text, todo.id, todo.completed));
}

// Save todos to localStorage
function saveTodos() {
    const todos = Array.from(todoList.children).map(item => ({
        id: item.dataset.id,
        text: item.textContent.replace('Delete', '').trim(),
        completed: item.classList.contains('completed')
    }));
    localStorage.setItem('todos', JSON.stringify(todos));
}

// Render a todo item
function renderTodo(text, id, completed = false) {
    const li = document.createElement('li');
    li.className = 'todo-item' + (completed ? ' completed' : '');
    li.dataset.id = id;

    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = completed;
    checkbox.addEventListener('change', () => {
        li.classList.toggle('completed');
        saveTodos();
    });

    const label = document.createElement('label');
    label.textContent = text;

    const deleteBtn = document.createElement('button');
    deleteBtn.className = 'delete-btn';
    deleteBtn.textContent = 'Delete';
    deleteBtn.addEventListener('click', (e) => {
        e.preventDefault();
        li.remove();
        saveTodos();
    });

    li.appendChild(checkbox);
    li.appendChild(label);
    li.appendChild(deleteBtn);
    todoList.appendChild(li);
}

// Add new todo
addBtn.addEventListener('click', () => {
    const text = todoInput.value.trim();
    if (text) {
        const id = Date.now().toString();
        renderTodo(text, id);
        saveTodos();
        todoInput.value = '';
        todoInput.focus();
    }
});

// Allow Enter key
todoInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        addBtn.click();
    }
});

// Load todos on page load
document.addEventListener('DOMContentLoaded', loadTodos);
