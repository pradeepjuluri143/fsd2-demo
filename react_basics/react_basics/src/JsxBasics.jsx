import React from 'react';
import reactLogo from './assets/react.svg';

/**
 * JsxBasics Component
 * Demonstrates core JSX concepts in React:
 * 1. Embedding JS Expressions in JSX ({})
 * 2. JSX Attributes & Inline Styles (className, style={{}})
 * 3. Fragment usage (<> ... </>)
 * 4. Conditional Rendering (Ternary & && operator)
 * 5. Rendering Lists with .map() and key prop
 * 6. Event Handling (onClick)
 * 7. Loading Assets (public/ vs src/assets/)
 */

export default function JsxBasics() {
  // 1. Variables & Expressions
  const greeting = "Welcome to React JSX Basics!";
  const user = {
    name: "JP",
    role: "Developer",
    isLoggedIn: true,
    unreadCount: 3,
  };

  // 2. Data for List Rendering
  const skills = [
    { id: 1, name: "JSX Syntax", category: "Core" },
    { id: 2, name: "Components & Props", category: "Core" },
    { id: 3, name: "State & Hooks", category: "Advanced" },
    { id: 4, name: "Event Handling", category: "Core" },
  ];

  // 3. Event Handler Function
  const handleClick = (message) => {
    alert(message);
  };

  // 4. Custom Inline Style Object
  const cardStyle = {
    backgroundColor: '#1e1e2e',
    color: '#cdd6f4',
    padding: '24px',
    borderRadius: '12px',
    maxWidth: '650px',
    margin: '20px auto',
    boxShadow: '0 4px 20px rgba(0,0,0,0.3)',
    fontFamily: 'Segoe UI, Tahoma, Geneva, Verdana, sans-serif',
    textAlign: 'left',
  };

  const sectionStyle = {
    borderBottom: '1px solid #45475a',
    paddingBottom: '16px',
    marginBottom: '16px',
  };

  return (
    <div style={cardStyle}>
      <h1 style={{ color: '#89b4fa', marginTop: 0 }}>{greeting}</h1>

      {/* Concept 1: Embedding JavaScript Expressions */}
      <section style={sectionStyle}>
        <h2>1. Embedding Expressions</h2>
        <p>Hello, <strong>{user.name}</strong>! Your role is: <em>{user.role}</em>.</p>
        <p>Math Expression (5 + 10): <strong>{5 + 10}</strong></p>
        <p>String Method Output: <strong>{user.name.toUpperCase()}</strong></p>
      </section>

      {/* Concept 2: JSX Attributes & Inline Styling */}
      <section style={sectionStyle}>
        <h2>2. JSX Attributes & Styling</h2>
        <p className="highlight-text">
          Use <code>className</code> for CSS classes and <code>style={"{ { property: 'value' } }"}</code> for inline styling.
        </p>
        <div style={{ background: '#313244', padding: '10px', borderRadius: '6px' }}>
          <span style={{ color: '#a6e3a1', fontWeight: 'bold' }}>✓ Styled Container</span>
        </div>
      </section>

      {/* Concept 3: Conditional Rendering */}
      <section style={sectionStyle}>
        <h2>3. Conditional Rendering</h2>
        {/* Ternary Operator */}
        <p>
          Status:{' '}
          {user.isLoggedIn ? (
            <span style={{ color: '#a6e3a1' }}>Logged In</span>
          ) : (
            <span style={{ color: '#f38ba8' }}>Logged Out</span>
          )}
        </p>

        {/* Logical && Operator */}
        {user.unreadCount > 0 && (
          <p style={{ background: '#f38ba8', color: '#11111b', padding: '6px 12px', borderRadius: '20px', display: 'inline-block' }}>
            🔔 You have {user.unreadCount} unread notification(s)!
          </p>
        )}
      </section>

      {/* Concept 4: Rendering Lists with map() */}
      <section style={sectionStyle}>
        <h2>4. Rendering Lists</h2>
        <ul style={{ paddingLeft: '20px' }}>
          {skills.map((skill) => (
            <li key={skill.id} style={{ margin: '6px 0' }}>
              <strong>{skill.name}</strong> - <small style={{ color: '#b4befe' }}>{skill.category}</small>
            </li>
          ))}
        </ul>
      </section>

      {/* Concept 5: Event Handling */}
      <section style={sectionStyle}>
        <h2>5. Event Handling</h2>
        <button
          onClick={() => handleClick('You clicked the JSX Demo Button!')}
          style={{
            backgroundColor: '#89b4fa',
            color: '#11111b',
            border: 'none',
            padding: '10px 18px',
            borderRadius: '6px',
            cursor: 'pointer',
            fontWeight: 'bold',
            fontSize: '14px',
          }}
        >
          Click Me (JSX Event)
        </button>
      </section>

      {/* Concept 6: Assets (public vs src/assets) */}
      <section style={{ marginBottom: 0 }}>
        <h2>6. Assets: <code>public/</code> vs <code>src/assets/</code></h2>
        <div style={{ display: 'flex', gap: '20px', alignItems: 'center', marginTop: '10px' }}>
          <div>
            <p><small>From <code>src/assets/</code> (Imported in JS, Bundled & Hashed):</small></p>
            <img src={reactLogo} width="40" height="40" alt="React Logo from src/assets" />
          </div>
          <div>
            <p><small>From <code>public/</code> (Direct Root URL, Unprocessed):</small></p>
            <img src="/vite.svg" width="40" height="40" alt="Vite Logo from public/" />
          </div>
        </div>
      </section>
    </div>
  );
}

