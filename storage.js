export const saveTasks = (tasks) => {
localStorage.setItem("tasks", JSON.stringify(tasks));
};

export const loadTasks = () => {
try{
return JSON.parse(localStorage.getItem("tasks")) || [];
}
catch{
return [];
}
};