# How to Start & Build a React App from Scratch

This guide provides a step-by-step walkthrough on how to create, develop, and build a React application from scratch using modern tooling.

---

## 📋 Prerequisites

Before starting, ensure you have the following installed on your machine:

1. **Node.js**: Download and install Node.js (v18.0 or higher recommended) from [nodejs.org](https://nodejs.org/).
2. **Package Manager**: `npm` comes bundled with Node.js. (Alternatively, you can use `yarn` or `pnpm`).

Verify your installation in terminal/command prompt:
```bash
node -v
npm -v
```

---

## ⚡ Method 1: Using Vite (Recommended Standard)

[Vite](https://vitejs.dev/) is the recommended modern build tool for React apps. It provides fast server startup and instant Hot Module Replacement (HMR).

### Step 1: Create a New React Project
Run the following command in your terminal:
```bash
npm create vite@latest my-react-app -- --template react
```
*(For TypeScript, use `-- --template react-ts`)*

### Step 2: Navigate into Project Directory
```bash
cd my-react-app
```

### Step 3: Install Project Dependencies
```bash
npm install
```

### Step 4: Start the Development Server
```bash
npm run dev
```
Open the local URL displayed in your terminal (usually `http://localhost:5173`) in your browser to see your running React app.

### Step 5: Build for Production
When ready to deploy your app:
```bash
npm run build
```
This generates optimized production files inside the `dist/` directory.

### Step 6: Preview the Production Build locally
```bash
npm run preview
```

---

## 🛠️ Method 2: Manual Setup from Scratch (Step-by-Step)

If you want to build a React application completely from scratch to understand how the pieces connect: Please make a note that this is deprecated

### Step 1: Initialize Project Directory
```bash
mkdir my-custom-react-app
cd my-custom-react-app
npm init -y
```

### Step 2: Install React & React DOM
```bash
npm install react react-dom
```

### Step 3: Install Vite and React Plugin as Dev Dependencies
```bash
npm install -D vite @vitejs/plugin-react
```

### Step 4: Create Configuration File (`vite.config.js`)
Create a file named `vite.config.js` in the root directory:
```javascript
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
});
```

### Step 5: Create Entry HTML File (`index.html`)
Create `index.html` in the root directory:
```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>My React App from Scratch</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>
```

### Step 6: Create Application Source Files
Create a `src` directory and add your main entry points:

1. **`src/main.jsx`**:
```javascript
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
```

2. **`src/App.jsx`**:
```javascript
import React from 'react';

export default function App() {
  return (
    <div style={{ fontFamily: 'sans-serif', textAlign: 'center', marginTop: '50px' }}>
      <h1>Hello, React from Scratch! 🚀</h1>
      <p>Your custom React application is up and running.</p>
    </div>
  );
}
```

### Step 7: Update `package.json` Scripts
Open `package.json` and update the `"scripts"` section:
```json
"scripts": {
  "dev": "vite",
  "build": "vite build",
  "preview": "vite preview"
}
```

### Step 8: Run and Build
- Start dev server: `npm run dev`
- Build production bundle: `npm run build`

---

## 🌐 Method 3: Framework Setup (Next.js)

For full-stack applications, server-side rendering (SSR), or static site generation (SSG):

```bash
npx create-next-app@latest my-next-app
cd my-next-app
npm run dev
```

---

## 📁 Typical React Project Folder Structure

```text
my-react-app/
├── node_modules/       # Installed dependencies
├── public/             # Static unprocessed assets (favicon, robots.txt, etc.)
├── src/                # Application source code
│   ├── assets/         # Processed assets (images, fonts, styles imported in JS)
│   ├── components/     # Reusable React components
│   ├── App.jsx         # Main App component
│   └── main.jsx        # Entry point DOM rendering
├── index.html          # HTML entry point
├── package.json        # Dependencies & scripts
├── vite.config.js      # Vite build configuration
└── README.md           # Project documentation
```

---

## 🖼️ Difference Between `public/` and `src/assets/`

| Feature | `public/` Folder | `src/assets/` Folder |
| :--- | :--- | :--- |
| **Processing** | **Unprocessed**: Copied as-is directly into build output (`dist/`). | **Processed & Bundled**: Processed, minified, and optimized by build tools (Vite/Webpack). |
| **Usage / Syntax** | Referenced via absolute path: `<img src="/logo.png" />` (No `import`). | Imported in JS/JSX: `import logo from './assets/logo.png'` or referenced in CSS. |
| **Caching & Hashing** | Static file names. No cache-busting hashes. | Generates unique content hashes (e.g. `logo-a1b2c3.png`) for optimal browser caching. |
| **Build-time Check** | Missing files result in **404 runtime errors** (not caught during build). | Missing files trigger **compile-time build errors**, preventing broken links in production. |
| **Asset Inlining** | Never inlined. Always served as separate network requests. | Small files (e.g. <4KB) can be auto-inlined as Base64 data URIs to reduce HTTP requests. |
| **Best Used For** | `favicon.ico`, `robots.txt`, `manifest.json`, static JSON files, dynamic paths. | Component images, icons, logos, custom fonts, CSS/SCSS modules. |

---

## 💡 Summary of Key Commands

| Action | Command |
| :--- | :--- |
| **Create Project (Vite)** | `npm create vite@latest my-app -- --template react` |
| **Install Packages** | `npm install` |
| **Run Dev Server** | `npm run dev` |
| **Build for Production** | `npm run build` |
| **Preview Build** | `npm run preview` |

