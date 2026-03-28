let tasks = [];
function addTask(value) {
  tasks.push(value);
  let container = document.getElementById("taskList");
  localStorage.setItem("tasks", JSON.stringify(tasks));
  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i);
    const value = localStorage.getItem(key);

    const row = document.createElement("div");
    row.className = "row";
    row.innerHTML = `

    <div class="col-2">
            <button type="button" class="btn btn-sm btn-outline-success mx-0" onclick='taskDone(this)'>
              Done
            </button>
          </div>

          <div class="text-center col-7 " id="taskName" >${value}</div>
          <div class="col-2">
            <button type="button" class="btn btn-sm btn-outline-danger" onclick='taskRemove(this)'>
              Remove
            </button>
          </div>`;
    container.appendChild(row);
  }
}

function taskDone(button) {
  // go to the task text (middle div)
  let taskText = button.parentElement.nextElementSibling;

  taskText.innerHTML = `<s>${taskText.innerText}</s>`;
}
function taskRemove(button) {
  button.closest(".row").remove();
}
