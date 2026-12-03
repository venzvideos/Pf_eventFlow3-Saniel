const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const list = document.getElementById("list");


addBtn.addEventListener("click", function () {
  const text = taskInput.value.trim();
  if (text === "") return;

  const li = document.createElement("li");
  li.textContent = text;

  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "x";
  deleteBtn.className = "delete";

  li.appendChild(deleteBtn);
  list.appendChild(li);

  taskInput.value = "";
});

list.addEventListener("click", function (e) {
  if (e.target.className === "delete") {
    e.target.parentElement.remove();
  } else if (e.target.tagName === "LI") {
    e.target.classList.toggle("done");
  }
});
