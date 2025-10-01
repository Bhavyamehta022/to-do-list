const taskInput = document.getElementById("taskValue");
const addBtn = document.getElementById("addButton");
const allList = document.getElementById("list");
const dynamicDiv = document.getElementById("taskList");

const completedList = document.createElement("ul");
const pendingList = document.createElement("ul");

let listUpdate = [];

addBtn.addEventListener("click", () => {
  const task = taskInput.value;
  if (task) {
    const id = "id-" + Math.random().toString().slice(2, 9);
    createTask(id, task, "all");
  } else {
    alert("Please write something!");
  }
  taskInput.value = "";
  taskInput.focus();
});
const createTask = (id, value, status) => {
  const list = document.createElement("li");
  const span = document.createElement("span");
  list.id = id;
  span.textContent = value;
  const button = document.createElement("button");
  const input = document.createElement("input");
  input.type = "checkbox";
  button.textContent = "Delete";
  list.appendChild(input);
  list.appendChild(span);
  list.appendChild(button);
  input.addEventListener("change", (event) => {
    if (event.target.checked) {
      span.style.textDecoration = "line-through";
      listUpdate = listUpdate.map((item) =>
        item.id == id ? { ...item, status: "completed" } : item
      );
    } else {
      span.style.textDecoration = "none";
      listUpdate = listUpdate.map((item) =>
        item.id == id ? { ...item, status: "all" } : item
      );
    }
    localStorage.setItem("allList", JSON.stringify(listUpdate));
  });
  allList.appendChild(list);
  listUpdate.push({ id: id, status: status, value: value });
  button.addEventListener("click", () => {
    list.remove();
    listUpdate = listUpdate.filter((item) => item.id != id);
    localStorage.setItem("allList", JSON.stringify(listUpdate));
  });
  localStorage.setItem("allList", JSON.stringify(listUpdate));
};
window.addEventListener("DOMContentLoaded", () => {
  const storedList = JSON.parse(localStorage.getItem("allList"));
  if (storedList.length) {
    storedList.forEach((item) => {
      const { id, status, value } = item;
      createTask(id, value, status);
      if (status === "completed") {
        const taskElement = document.getElementById(id);
        if (taskElement) {
          const span = taskElement.querySelector("span");
          const input = taskElement.querySelector("input");
          if (span) {
            span.style.textDecoration = "line-through";
          }
          if (input) {
            input.checked = true;
          }
        }
      }
    });
  }
});
