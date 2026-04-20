let tasks = [];

function addTask() {
  let title = document.getElementById("title").value;
  let desc = document.getElementById("desc").value;
  let status = document.getElementById("status").value;

  if(title === "") {
    alert("Title required!");
    return;
  }

  tasks.push({ title, desc, status });

  document.getElementById("title").value = "";
  document.getElementById("desc").value = "";

  renderTasks();
}

function renderTasks() {
  let list = document.getElementById("list");
  let search = document.getElementById("search").value.toLowerCase();

  list.innerHTML = "";

  tasks
    .filter(task => task.title.toLowerCase().includes(search))
    .forEach((task, index) => {

      let div = document.createElement("div");
      div.className = "card";

      div.innerHTML = `
        <h3 class="${task.status === 'Done' ? 'done' : 'pending'}">
          ${task.title}
        </h3>
        <p>${task.desc}</p>
        <small>Status: ${task.status}</small>
        <br><br>
        <button onclick="deleteTask(${index})">Delete</button>
        <button onclick="toggleStatus(${index})">Toggle</button>
      `;

      list.appendChild(div);
    });
}

function deleteTask(index) {
  tasks.splice(index, 1);
  renderTasks();
}

function toggleStatus(index) {
  tasks[index].status =
    tasks[index].status === "Done" ? "Pending" : "Done";

  renderTasks();
}