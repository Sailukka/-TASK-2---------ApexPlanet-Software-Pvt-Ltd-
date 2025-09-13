
document.getElementById('contact-form').addEventListener('submit', function (e) {
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();
  const error = document.getElementById('form-error');

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!name || !email || !message) {
    e.preventDefault();
    error.textContent = 'Please fill out all fields.';
  } else if (!emailRegex.test(email)) {
    e.preventDefault();
    error.textContent = 'Please enter a valid email address.';
  } else {
    error.textContent = '';
    alert('Form submitted successfully!');
  }
});

const todoForm = document.getElementById('todo-form');
const taskInput = document.getElementById('task-input');
const tasksList = document.getElementById('tasks');

todoForm.addEventListener('submit', function (e) {
  e.preventDefault();
  const taskText = taskInput.value.trim();
  if (taskText === '') return;

  const li = document.createElement('li');
  li.textContent = taskText;

  const removeBtn = document.createElement('button');
  removeBtn.textContent = 'Remove';
  removeBtn.classList.add('remove-btn');
  removeBtn.onclick = () => li.remove();

  li.appendChild(removeBtn);
  tasksList.appendChild(li);
  taskInput.value = '';
});
