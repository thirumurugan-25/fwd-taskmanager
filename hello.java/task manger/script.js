// script.js

const form = document.getElementById('task-form');
const input = document.getElementById('task-input');
const tasksUl = document.getElementById('tasks');
const progressBar = document.getElementById('progress-bar');

// Retrieve tasks from Local Storage or start empty
let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

function saveTasks() {
  localStorage.setItem('tasks', JSON.stringify(tasks));
}

// Calculate and update progress bar
function updateProgress() {
  if (!tasks.length) {
    progressBar.style.width = '0%';
    return;
  }
  const completed = tasks.filter(t => t.completed).length;
  const percent = Math.round((completed / tasks.length) * 100);
  progressBar.style.width = percent + '%';
}

// Render tasks list
function renderTasks() {
  tasksUl.innerHTML = '';
  tasks.forEach(task => {
    const li = document.createElement('li');
    li.className = 'task-item' + (task.completed ? ' completed' : '');
    li.dataset.id = task.id;

    li.innerHTML = `
      <span class="text">${task.text}</span>
      <button class="delete-btn">×</button>
    `;

    // Toggle complete on text click
    li.querySelector('.text').addEventListener('click', () => {
      task.completed = !task.completed;
      saveTasks();
      renderTasks();
      updateProgress();
    });

    // Delete on button click
    li.querySelector('.delete-btn').addEventListener('click', () => {
      tasks = tasks.filter(t => t.id !== task.id);
      saveTasks();
      renderTasks();
      updateProgress();
    });

    tasksUl.appendChild(li);
  });
}

// Handle new task submissions
form.addEventListener('submit', e => {
  e.preventDefault();
  const text = input.value.trim();
  if (!text) return;
  tasks.push({ id: Date.now(), text, completed: false });
  input.value = '';
  saveTasks();
  renderTasks();
  updateProgress();
});


renderTasks();
updateProgress();