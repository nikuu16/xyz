export function validateTaskInput(text){

const error = document.getElementById("error-message");

if(!text.trim()){
error.textContent = "Task cannot be empty.";
return false;
}

if(text.length > 120){
error.textContent = "Task too long.";
return false;
}

error.textContent = "";
return true;

}