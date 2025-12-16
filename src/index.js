const TaskManager = require('./taskManager');


const manager = new TaskManager();

//ADD TASK CALL
manager.addTask(
    'akansha',
    'study Node.js',
    'Understand class and methods',
    'high',
    '2025-12-20'
);

manager.addTask(
  'rahul',
  'Learn JavaScript',
  'Revise ES6 concepts',
  'medium',
  '2025-12-22'
);


manager.addTask(
  'priya',
  'Database Practice',
  'Practice SQL queries',
  'high',
  '2025-12-25'
);

manager.addTask(
  'aman',
  'Project Work',
  'Complete Task Management System',
  'low',
  null
);

console.log("All Tasks:");
console.log(manager.viewAllTasks("akansha"));

console.log("Completed Tasks:");
console.log(manager.viewCompletedTasks("akansha"));

console.log("Incomplete Tasks:");
console.log(manager.viewIncompleteTasks("akansha"));

console.log("Sorted by Priority:");
console.log(manager.sortByPriority("akansha"));

console.log("Sorted by Due Date:");
console.log(manager.sortByDueDate("akansha"));

manager.editTask(
  "akansha",
  1,
  { title: "Revise Node.js", priority: "medium" }
);

//console.log(manager.viewAllTasks("akansha"));
manager.markTaskStatus("akansha", 1, true);

console.log("Sort by creation date:");
console.log(manager.sortByCreationDate("akansha"));
