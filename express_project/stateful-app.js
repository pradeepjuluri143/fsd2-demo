const express = require('express');
const cookieParser = require('cookie-parser');
const session = require('express-session');
const app = express();

// i) Configure Template Engine
app.set('view engine', 'ejs');

// Middleware

// express.urlencoded({ extended: true }):
// ----------------------------------------
// 1. Purpose: Parses incoming HTTP POST requests with URL-encoded data (from HTML forms: application/x-www-form-urlencoded).
// 2. Functionality: Reads the request body stream and populates `req.body` with a JavaScript object (e.g., req.body.username, req.body.password). Without this middleware, `req.body` would be undefined!
// 3. `extended: true`: Uses the 'qs' library to parse data, allowing rich/nested objects and arrays in form submissions.
//    (If set to `false`, it uses the native 'querystring' library which only parses basic strings/arrays).
app.use(express.urlencoded({ extended: true }));

app.use(cookieParser()); // Required to read/write signed and unsigned HTTP cookies (req.cookies)

// ii) Maintain Sessions (express-session middleware configuration)
// -----------------------------------------------------------------
app.use(session({
    // 1. secret (Required):
    //    - Importance: CRITICAL FOR SECURITY.
    //    - Uses this secret key to sign the session ID cookie (connect.sid) to prevent client-side tampering/forging.
    secret: 'my-secret-key',

    // 2. resave (Boolean):
    //    - Importance: PERFORMANCE & DATA CONSISTENCY.
    //    - `false` (Recommended): Prevents saving session back to store if session was not modified during request. Avoids unnecessary store writes & race conditions.
    //    - `true`: Forces session to be saved back to store even if un-modified.
    resave: false,

    // 3. saveUninitialized (Boolean):
    //    - Importance: STORAGE EFFICIENCY & PRIVACY/GDPR COMPLIANCE.
    //    - `true`: Forces a new/empty ("uninitialized") session to be saved to store & sends session cookie to browser immediately on first request.
    //    - `false`: Session is only saved & cookie set after user data is added (e.g., upon successful login).
    saveUninitialized: true,

    // 4. cookie (Object):
    //    - Importance: SESSION LIFETIME & SECURITY SETTINGS.
    //    - Configures options for the session cookie sent to the client browser.
    cookie: { 
        maxAge: 60000 // Lifetime of cookie in milliseconds (60,000 ms = 1 minute). Browser auto-deletes cookie after expiry.
        // httpOnly: true (default) - Prevents client-side JS (XSS) from reading cookie
        // secure: false - Set to true in production with HTTPS
    }
}));

// iv) Protect private routes (Middleware function)
const authMiddleware = (req, res, next) => {
    if (req.session.isLoggedIn) {
        next(); // User is authenticated, proceed to the route
    } else {
        res.redirect('/login'); // Redirect to login if not authenticated
    }
};

// Public Route: Login Page
app.get('/login', (req, res) => {
    res.render('login', { error: null });
});

// iii) Implement Login
app.post('/login', (req, res) => {
    const { username, password } = req.body;

    // Basic hardcoded check (User: admin, Pass: 123)
    if (username === 'admin' && password === '123') {
        req.session.isLoggedIn = true;
        req.session.username = username;
        
        // i) Create a custom cookie (e.g., for user preferences)
        res.cookie('lastVisit', new Date().toLocaleTimeString());
        
        res.redirect('/dashboard');
    } else {
        res.render('login', { error: 'Invalid credentials!' });
    }
});

// iv) Private Route: Dashboard
app.get('/dashboard', authMiddleware, (req, res) => {
    // i) Read cookies and ii) Access session data
    const lastVisit = req.cookies.lastVisit || 'First time!';
    res.render('dashboard', { 
        user: req.session.username,
        lastVisit: lastVisit
    });
});

// iii) Implement Logout
app.get('/logout', (req, res) => {
    req.session.destroy(() => {
        res.clearCookie('connect.sid'); // Clear the session cookie
        res.redirect('/login');
    });
});

app.listen(3000, () => console.log('Server: http://localhost:3000/login'));