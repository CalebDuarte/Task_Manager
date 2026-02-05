let tasks = [];

//create addTask() function
function addTask(){
    const input = document.getElementById('taskInput');
    const task = input.value.trim();
    
    console.log(task);

    //check for blank text
    if(task !==''){
        tasks.push(task)
        input.value='';
        console.log(tasks);
        displayTasks()
    }
}
//to display task items
function displayTasks(){
    const taskList = document.getElementById('taskList');
    let html = '';
   tasks.forEach(function(task,i){
        html+=`
        <div class="task-item">
        <span class = "task-text">${task} </span>
        <div class = "button-group">
            <button class = "edit-btn" onclick="editTask(${i})"> Edit </button>
            <button class = "delete-btn" onclick="deleteTask(${i})"> Delete </button>
        </div>
        </div>`;
   })
    taskList.innerHTML = html;
    console.log(tasks);
}

// function editTask()

function editTask(index){
    const newTask = prompt('Edit Task:', tasks[index]);
    //const newTask = tasks[index];
    console.log(newTask);
    if(newTask !== null && newTask.trim() !== ''){
        tasks[index] = newTask.trim();
        displayTasks();
    }
    console.log(tasks)
}

//function deleteTask()

function deleteTask(index){
    tasks.splice(index,1)
    console.log(tasks)
    displayTasks()
}