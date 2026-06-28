/**
 * 1. IMPORTING EXPRESS
 * We require the 'express' module which we installed via npm. 
 * This gives us the tools to handle web requests and responses.
 */
const express = require('express');

/**
 * 2. INITIALIZING THE APP
 * We call the express function to create an 'app' object.
 * Think of this object as the "brain" of your web server.
 */
const app = express();

/**
 * 3. SETTING THE PORT
 * This is the 'address' or 'door' on your computer where the server lives.
 * 3000 is a standard choice for local development.
 */
const PORT = 3000;

// ---------------------------------------------------------
// ROUTING SECTION: How the server handles different URLs
// ---------------------------------------------------------

/**
 * 4. THE HOME ROUTE (GET Request)
 * app.get() tells the server: "When a user visits this URL, do this."
 * '/' represents the root (the main page).
 * 'req' (Request) = Information coming FROM the user.
 * 'res' (Response) = What the server sends BACK to the user.
 */
app.get('/', (req, res) => {
  // .send() sends a simple string of text or HTML to the browser.
  res.send('<h1>Welcome SVECW!</h1><p>You have reached the Home Page.</p>');
});

/**
 * 5. THE ABOUT ROUTE
 * This handles 'http://localhost:3000/about'.
 */
app.get('/about', (req, res) => {
  res.send('This server was built as a learning exercise for Express.js by SVECW AI Department.');
});

/**
 * 6. THE DATA (JSON) ROUTE
 * Modern apps often send data instead of text.
 * .json() automatically formats your JavaScript object into a JSON string
 * that other apps or frontend frameworks (like React) can read.
 */
app.get('/api/status', (req, res) => {
  res.json({
    active: true,
    version: "1.0.0",
    message: "The server is healthy and responding!"
  });
});

/**
 * 7. STARTING THE SERVER
 * This line actually turns the server "on."
 * It tells the app to start listening for traffic on our defined PORT.
 */
app.listen(PORT, () => {
  // This message only appears in your Terminal, not the browser.
  // It lets the developer know everything started correctly.
  console.log(`Success! Server is running at http://localhost:${PORT}`);
  console.log('Press Ctrl+C to stop the server.');
});