const express = require('express');
const app = express();
const PORT = 3000;

/**
 * 1. ROUTE PARAMETERS (Identify a specific item)
 * Syntax: We use a colon ':' followed by a variable name.
 * Example URL: http://localhost:3000/user/25
 */
app.get('/user/:id', (req, res) => {
  // Express automatically puts anything after '/user/' into 'req.params'.
  const userId = req.params.id; 
  
  res.send(`<h1>User Profile</h1><p>You are viewing the profile for User ID: <strong>${userId}</strong></p>`);
});

/**
 * 2. MULTIPLE ROUTE PARAMETERS
 * Example URL: http://localhost:3000/flights/BOM/DEL
 */
app.get('/flights/:from/:to', (req, res) => {
  // We can destructure multiple parameters at once
  const { from, to } = req.params;
  
  res.send(`Searching for flights departing from <b>${from}</b> arriving at <b>${to}</b>.`);
});

/**
 * 3. QUERY PARAMETERS (Filter or Search)
 * Unlike Route Params, you DON'T define Query Params in the route path.
 * Express simply listens for the '?' in the URL automatically.
 * Example URL: http://localhost:3000/search?category=books&sort=price
 */
app.get('/search', (req, res) => {
  // Access data using 'req.query'
  const category = req.query.category;
  const sort = req.query.sort;

  // Note: If the user doesn't provide these in the URL, the variables will be 'undefined'.
  res.json({
    message: "Search Results",
    filteringBy: category || "None",
    sortingBy: sort || "Default"
  });
});

app.listen(PORT, () => {
  console.log(`Dynamic server running at http://localhost:${PORT}`);
});