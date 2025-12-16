const Task = require("./task");
const fs = require("fs");
const path = require("path");


class TaskManager {

  constructor() {
    this.users = {};
    this.filePath = path.join(__dirname, "../data/tasks.json");
    this.loadTasks(); 
  }

  // LOAD FROM FILE
  loadTasks() {
    if (fs.existsSync(this.filePath)) {
      const data = fs.readFileSync(this.filePath, "utf-8");
      this.users = JSON.parse(data);
    }
  }

  getUser(username) {
    if (!this.users[username]) {
      this.users[username] = { tasks: [] };
    }
    return this.users[username];
  }

//ADD TASK

addTask(username, title, description, priority, dueDate)
{
    const user = this.getUser(username);
    const id = user.tasks.length + 1;
    const task = new Task(id, title, description, priority, dueDate);
    user.tasks.push(task);
    this.saveTasks();
    console.log("✅ Task added successfully");
}  

// SAVE TASKS TO JSON FILE
  saveTasks() {
    fs.writeFileSync(
      this.filePath,
      JSON.stringify(this.users, null, 2),"utf-8"
    );
}

//VIEW ALL TASKS

viewAllTasks(username)
{
    return this.getUser(username).tasks;
}

// View completed tasks
  viewCompletedTasks(username) {
    return this.getUser(username).tasks.filter(t => t.completed);
  }

  // View incomplete tasks
  viewIncompleteTasks(username) {
    return this.getUser(username).tasks.filter(t => !t.completed);
  }

  //SORT BY PRIORITY
  sortByPriority(username)
  {
    const order = {high: 1, medium: 2, low: 3};
    return this.getUser(username).tasks.sort(
        (a, b) => order[a.priority] - order[b.priority]
    );
  }

  //SORT BY DUE DATE
  sortByDueDate(username)
  {
    const order = {high: 1, medium: 2, low: 3};
    return this.getUser(username).tasks.sort(
        (a, b) =>{
            if(!a.dueDate) return 1;
            if(!b.dueDate) return-1;
            return new Date(a.dueDate) - new Date(b.dueDate);
        }
    );
  }

  //EDIT TASK
  editTask(username, taskId, updates)
  {
      const user = this.getUser(username);
      const task = user.tasks.find(t => t.id === taskId);

      if(!task)
      {
        console.log("Task not found");
      }
      //UPDATES ONLY PROVIDED FIELDS
      if(updates.title) task.title = updates.title;
      if(updates.discription) task.discripttion = updates.discription;
      if(updates.priority) task.priority = updates.priority;
      if(updates.dueDate) task.dueDate = updates.dueDate;

      this.saveTasks();
      console.log("✅ Task updated successfully");

  }

  // DELETE TASK
deleteTask(username, taskId) {
  const user = this.getUser(username);

  const index = user.tasks.findIndex(t => t.id === taskId);

  if (index === -1) {
    console.log(" Task not found");
    return;
  }

  user.tasks.splice(index, 1);
  this.saveTasks();

  console.log("Task deleted successfully");
}

// MARK TASK AS COMPLETED / UNCOMPLETED
markTaskStatus(username, taskId, status) {
  const user = this.getUser(username);
  const task = user.tasks.find(t => t.id === taskId);

  if (!task) {
    console.log("Task not found");
    return;
  }

  task.completed = status;
  this.saveTasks();

  console.log(
    status
      ? "Task marked as completed"
      : "Task marked as uncompleted"
  );
}
// SORT BY CREATION DATE (Oldest → Newest)
sortByCreationDate(username) {
  return this.getUser(username).tasks.sort(
    (a, b) => new Date(a.createdAt) - new Date(b.createdAt)
  );
}


  }
  
    

module.exports = TaskManager;