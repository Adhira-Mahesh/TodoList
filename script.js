let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
renderTasks();
function renderTasks() {
  let container = document.getElementById("taskList");
  container.innerHTML = "";

  tasks.forEach((element, index) => {
    const row = document.createElement("div");
    row.className = "row";

    row.innerHTML = `
      <div class="col-2">
        <button type="button" class="btn btn-sm btn-outline-success" onclick='taskDone(this)'>
          Done
        </button>
      </div>

      <div class="text-center col-7">${element}</div>

      <div class="col-2">
        <button type="button" class="btn btn-sm btn-outline-danger" onclick='taskRemove(${index})'>
          Remove
        </button>
      </div>
    `;

    container.appendChild(row);
  });
}

function addTask(value) {
  tasks.push(value);

  localStorage.setItem("tasks", JSON.stringify(tasks));

  renderTasks();
}

function taskDone(button) {
  let taskText = button.parentElement.nextElementSibling;

  taskText.innerHTML = `<s>${taskText.innerText}</s>`;
}
function taskRemove(index) {
  tasks.splice(index, 1);

  localStorage.setItem("tasks", JSON.stringify(tasks));

  renderTasks();
}
