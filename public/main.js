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

function deleteTask(e) {
  let task = e.target.parentElement.parentElement;
  let id = task.children[1].textContent;
  console.log(task,id);
  const options = {
    method: 'DELETE'
  };
  fetch(url+'/'+id, options)
    .then(res => res.json())
    .then(data => {
      updateTasks();
    });
}

function editTask(e) {
  console.log('Editando tarea...');
  let task = e.target.parentElement;
  let id = task.children[1].textContent;
  console.log(task,id);
  let p = e.target;
  p.contentEditable = true;
}

function saveTask(e) {
  let task = e.target.parentElement;
  let text = e.target.textContent;
  let id = task.children[1].textContent;
  const options = {
    method: 'PUT',
    body: JSON.stringify({ description: text }),
    headers: { 'Content-Type': 'application/json' }
  };
  fetch(url+'/'+id, options)
    .then(res => res.json())
    .then(data => {
      updateTasks();
    });
  //console.log(task,id);
  //console.log(e.target.textContent);
}

function createTask(task) {
  let card = document.createElement('div');
  card.classList.add('task');
  let p = document.createElement('p');
  p.ondblclick = editTask;
  p.onblur = saveTask;
  let ctrls = document.createElement('div');
  let check = document.createElement('input');
  let del = document.createElement('button');
  let id = document.createElement('p');
  id.textContent = task.id;
  id.hidden = true;
  check.type = 'checkbox';
  check.value = task.id;
  if (task.done) { 
    check.checked = true;
    p.style.textDecoration = 'line-through';
  }
  check.onchange = handleChange;
  p.textContent = task.description;
  del.textContent = 'X';
  del.onclick = deleteTask;
  ctrls.append(check, del);
  card.append(p,id,ctrls);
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
  console.log(formData);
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