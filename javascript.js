let input = document.querySelector(".input");
let submit = document.querySelector(".add");
let tasksDiv = document.querySelector(".tasks");

//arry to store the tasks
let arrayOfTasks = [];

//ADDING tasks + making sure its not empty
submit.onclick = function () {
  if (input.value !== "") {
    addTaskToArray(input.value); //this line adds task in the array the input value is the text typed in the input will make the func later
    input.value = ""; // clears the input after submiting
  }
};

//this is the func that i said i will make later at the line 11
function addTaskToArray(taskText) {
  //data that will be stored in the array
  const task = {
    id: Date.now(), //makes the task id the time of now or the time it was created
    title: taskText,
    completed: false,
  };
  //this func pushs the task into the array with the id of the date it was added in
  arrayOfTasks.push(task);
  //this func add the tasks or elemnts to the main page
  addElementsToPageFrom(arrayOfTasks);
  //saves tasks to local storage
  addDataToLocalStorageFrom(arrayOfTasks);
}

function addElementsToPageFrom(arrayOfTasks) {
  //the next line cleats the old task div so we dont have a reapeted tasks
  tasksDiv.innerHTML = "";
  // looping on the arry of tasks
  arrayOfTasks.forEach((task) => {
    //creats the main div
    let div = document.createElement("div");
    div.className = "task";
    //checks if the task is done
    if (task.completed) {
      div.className = "task done";
    }
    div.setAttribute("data-id", task.id);
    div.appendChild(document.createTextNode(task.title));
    //creats the delet button inside the div
    let span = document.createElement("span");
    span.className = "del";
    span.appendChild(document.createTextNode("Delet"));
    //shows the buttons on the task
    div.appendChild(span);
    //adds the task we created up here into the main container
    tasksDiv.appendChild(div);
  });
}

function addDataToLocalStorageFrom(arrayOfTasks) {
  window.localStorage.setItem("tasks", JSON.stringify(arrayOfTasks));
}
