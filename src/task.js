class Task{
    constructor(id, title, description, priority, dueDate = null)
    {
       this.id = id;
       this.title = title;
       this.description = description;
       this.priority = priority;
       this.dueDate = dueDate;
       this.completed = false;
       this.createdAt = new Date().toISOString();
    }
}
module.exports = Task;