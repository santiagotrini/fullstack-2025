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
  p.textContent = task.description;
  card.append(p,check);
  return card;
}

function handleSubmit(e) {
  e.preventDefault();
  //fetch(url, options);
  e.target.reset();
}

updateTasks();