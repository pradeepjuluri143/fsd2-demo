const express = require('express');
const app = express();
const PORT = 3000;

/**
 * MIDDLEWARE
 * This is essential! It allows Express to read JSON data 
 * sent in the 'body' of a POST or PUT request.
 */
app.use(express.json());

// Mock Database (A simple array of objects)
let tasks = [
  { id: 1, title: "Learn Express" },
  { id: 2, title: "Master REST APIs" }
];

/**
 * 1. GET - Read all tasks
 * URL: http://localhost:3000/tasks
 */
app.get('/tasks', (req, res) => {
  res.json(tasks);
});

/**
 * 2. POST - Create a new task
 * URL: http://localhost:3000/tasks
 * Rule: The client sends a JSON body like: { "title": "New Task" } (or) { "id": 3, "title": "New Task" }
 * Note: If the client doesn't provide an 'id', we auto-generate it by taking the length of the tasks array + 1. which is not a good practice in real-world apps but works for this demo.
 */
app.post('/tasks', (req, res) => {
  const newTask = {
    id: req.body.id!=null?req.body.id: tasks.length + 1,
    title: req.body.title // Accessing data sent by the user
  };
  tasks.push(newTask);
  res.status(201).json(newTask); // 201 means "Created Successfully"
});

/**
 * 3. PUT - Update an existing task (Dynamic URL)
 * URL Example: http://localhost:3000/tasks/1
 */
app.put('/tasks/:id', (req, res) => {
  const id = parseInt(req.params.id); // Get ID from URL
  const task = tasks.find(t => t.id === id);

  if (task) {
    task.title = req.body.title; // Update the title with new data
    res.json({ message: "Task updated successfully", task });
  } else {
    res.status(404).json({ error: "Task not found" });
  }
});

/**
 * 4. DELETE - Remove a task (Dynamic URL)
 * URL Example: http://localhost:3000/tasks/2
 */
app.delete('/tasks/:id', (req, res) => {
    const id = parseInt(req.params.id);
    tasks = tasks.filter(t => t.id !== id);
    res.json({ message: `Task ${id} deleted`, remainingTasks: tasks });
});

app.listen(PORT, () => {
  console.log(`REST API Server running at http://localhost:${PORT}`);
});