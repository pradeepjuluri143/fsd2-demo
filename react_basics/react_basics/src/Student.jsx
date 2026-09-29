import React from 'react';

/**
 * Hardcoded Student Component
 * Displays student details with hardcoded static values.
 */
export default function Student() {
  const name = "JP";
  const department = "AI";
  const branch = "AIML";

  return (
    <div style={{
      border: '1px solid #45475a',
      borderRadius: '10px',
      padding: '16px 20px',
      margin: '16px 0',
      backgroundColor: '#1e1e2e',
      color: '#cdd6f4',
      textAlign: 'left'
    }}>
      <h3 style={{ color: '#89b4fa', marginTop: 0 }}>🎓 Student Component (Hardcoded)</h3>
      <p><strong>Name:</strong> {name}</p>
      <p><strong>Department:</strong> {department}</p>
      <p><strong>Branch:</strong> {branch}</p>
    </div>
  );
}
