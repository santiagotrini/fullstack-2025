const url = '/api/tasks';

function updateTasks() {
  fetch(url)
    .then(res => res.json())
    .then(tasks => {
      const container = document.querySelector('.container');
      container.innerHTML = '';
      for (let task of tasks) 
        container.append(createTask(task));
    });
}

function createTask(task) {
  let card = document.createElement('div');
  card.classList.add('task');
  let p = document.createElement('p');
  let check = document.createElement('input');
  check.type = 'checkbox';
  check.value = task.id;
  if (task.done) { 
    check.checked = true;
    p.style.textDecoration = 'line-through';
  }
  check.onchange = handleChange;
  p.textContent = task.description;
  card.append(p,check);
  return card;
}

function handleSubmit(e) {
  e.preventDefault();
  const formData = { description: e.target.task.value }
  const options = {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(formData)
  };
  fetch(url, options)
    .then(res => res.json())
    .then(data => {
      updateTasks();
    });
  e.target.reset();
}

function handleChange(e) {
  const id = e.target.value;
  const formData = { done: e.target.checked ? true : false };
  const options = {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(formData)
  };
  console.log(options);
  
  fetch(url + `/${id}`, options)
    .then(res => res.json())
    .then(data => {
      updateTasks();
    });
}

updateTasks();