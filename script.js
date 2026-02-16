const button = document.querySelector("#add-btn");
const input = document.querySelector("#input-box");
const listcontainer = document.querySelector("#list-container");

let addtodo = () => {
  if (input.value === "") {
    alert("u must have to write something");
  } else {
    let li = document.createElement("li");
    li.innerHTML = input.value;
    listcontainer.appendChild(li);
    let span = document.createElement("span");
    span.innerHTML = "\u00d7";
    li.appendChild(span);
  }
  input.value = "";
  saveData();
};

listcontainer.addEventListener(
  "click",
  (e) => {
    if (e.target.tagName === "LI") {
      e.target.classList.toggle("checked");
      saveData();
    } else if (e.target.tagName === "SPAN") {
      e.target.parentElement.remove();
      saveData();
    }
  },
  false,
);

let saveData = () => {
  localStorage.setItem("data", listcontainer.innerHTML);
};

let showData = () => {
  listcontainer.innerHTML = localStorage.getItem("data");
};

showData();

button.addEventListener("click", addtodo);
input.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    addtodo();
  }
});
