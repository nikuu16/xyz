import {saveTasks, loadTasks} from "./modules/storage.js";
import {renderTaskList} from "./modules/render.js";
import {validateTaskInput} from "./modules/validation.js";

let tasks = loadTasks();

const taskForm = document.getElementById("task-form");
const taskInput = document.getElementById("task-input");
const taskList = document.getElementById("task-list");
const taskCount = document.getElementById("task-count");
const filters = document.querySelectorAll(".filter");

let currentFilter = "all";

function createTask(text){

return {
id: Date.now(),
text: text.trim(),
completed: false,
createdAt: new Date().toISOString()
};

}

function updateStats(){

const remaining = tasks.filter(t => !t.completed).length;

taskCount.textContent = `${remaining} task(s) remaining`;

}

function getFilteredTasks(){

if(currentFilter === "active"){
return tasks.filter(t => !t.completed);
}

if(currentFilter === "completed"){
return tasks.filter(t => t.completed);
}

return tasks;

}

function refreshUI(){

renderTaskList(taskList, getFilteredTasks());
updateStats();

}

taskForm.addEventListener("submit", e => {

e.preventDefault();

if(!validateTaskInput(taskInput.value)) return;

tasks.push(createTask(taskInput.value));

saveTasks(tasks);

taskInput.value = "";

refreshUI();

});

taskList.addEventListener("click", e => {

const taskElement = e.target.closest(".task");

if(!taskElement) return;

const id = Number(taskElement.dataset.id);

const index = tasks.findIndex(t => t.id === id);

if(e.target.classList.contains("delete-btn")){

if(confirm("Delete this task?")){

tasks.splice(index,1);
saveTasks(tasks);
refreshUI();

}

}

});

taskList.addEventListener("change", e => {

if(e.target.type !== "checkbox") return;

const taskElement = e.target.closest(".task");

const id = Number(taskElement.dataset.id);

const task = tasks.find(t => t.id === id);

task.completed = e.target.checked;

saveTasks(tasks);

refreshUI();

});

filters.forEach(btn => {

btn.addEventListener("click", () => {

document.querySelector(".filter.active").classList.remove("active");

btn.classList.add("active");

currentFilter = btn.dataset.filter;

refreshUI();

});

});

refreshUI();