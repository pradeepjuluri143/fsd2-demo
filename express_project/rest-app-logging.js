const express = require('express');
const app = express();
const PORT = 3000;

/**
 * 1. BUILT-IN MIDDLEWARE
 * This allows Express to read JSON data sent in the body of POST/PUT requests.
 * Without this, req.body will be 'undefined'.
 */
app.use(express.json());

/**
 * 2. CUSTOM LOGGING MIDDLEWARE (Global)
 * This middleware runs for EVERY request that hits the server.
 */
app.use((req, res, next) => {
  const timestamp = new Date().toLocaleString();
  // Prints the time, the HTTP Method (GET/POST/etc), and the URL accessed
  console.log(`[${timestamp}] Incoming Request: ${req.method} to ${req.url}`);
  
  /**
   * IMPORTANT: next() tells Express to move to the next function.
   * If you forget this, the browser will spin forever (hang).
   */
  next(); 
});

/**
 * 3. CUSTOM SECURITY MIDDLEWARE (Example)
 * This simulates a check. For example, ensuring a 'User-Agent' exists.
 */
app.use((req, res, next) => {
  const userAgent = req.get('User-Agent');
  if (!userAgent) {
    return res.status(400).json({ error: "Browser identification missing!" });
  }
  // If everything is fine, proceed to the routes
  next();
});

// --- MOCK DATABASE ---
let tasks = [
  { id: 1, title: "Learn Express" },
  { id: 2, title: "Master REST APIs" }
];

// --- ROUTES ---

/**
 * GET - Read all tasks
 */
app.get('/tasks', (req, res) => {
  res.json(tasks);
});

/**
 * POST - Create a new task
 * Demonstrates: Handling req.body and ID generation
 */
app.post('/tasks', (req, res) => {
  const newTask = {
    // If user provides an ID use it, otherwise use array length + 1
    id: req.body.id != null ? req.body.id : tasks.length + 1,
    title: req.body.title 
  };
  tasks.push(newTask);
  res.status(201).json(newTask); 
});

/**
 * PUT - Update a task (Dynamic URL)
 * Demonstrates: Path Parameters (:id) and finding objects in an array
 */
app.put('/tasks/:id', (req, res) => {
  const id = parseInt(req.params.id); 
  const task = tasks.find(t => t.id === id);

  if (task) {
    task.title = req.body.title; 
    res.json({ message: "Task updated successfully", task });
  } else {
    res.status(404).json({ error: "Task not found" });
  }
});

/**
 * DELETE - Remove a task (Dynamic URL)
 */
app.delete('/tasks/:id', (req, res) => {
    const id = parseInt(req.params.id);
    tasks = tasks.filter(t => t.id !== id);
    res.json({ message: `Task ${id} deleted`, remainingTasks: tasks });
});

app.listen(PORT, () => {
  console.log(`-------------------------------------------`);
  console.log(`REST API Server running at http://localhost:${PORT}`);
  console.log(`Listening for requests...`);
  console.log(`-------------------------------------------`);
});