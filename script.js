const input   = document.getElementById('input');
const addBtn  = document.getElementById('add-btn');
const list    = document.getElementById('list');
const empty   = document.getElementById('empty');
const counter = document.getElementById('counter');

function updateUI() {
  const total = list.children.length;
  empty.style.display = total === 0 ? 'block' : 'none';
  counter.textContent = total;
}

function addTask() {
  const text = input.value.trim();
  if (!text) return;

  const li = document.createElement('li');

  const checkbox = document.createElement('input');
  checkbox.type = 'checkbox';
  checkbox.addEventListener('change', () => {
    li.classList.toggle('done', checkbox.checked);
  });

  const span = document.createElement('span');
  span.className = 'task-text';
  span.textContent = text;

  const del = document.createElement('button');
  del.className = 'delete-btn';
  del.textContent = '×';
  del.addEventListener('click', () => {
    li.remove();
    updateUI();
  });

  li.appendChild(checkbox);
  li.appendChild(span);
  li.appendChild(del);
  list.appendChild(li);

  input.value = '';
  updateUI();
}

addBtn.addEventListener('click', addTask);
input.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') addTask();
});

updateUI();
