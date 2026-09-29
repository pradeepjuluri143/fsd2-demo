import React from 'react';

/**
 * Dynamic Student Component
 * Accepts parameters (props) for name, department, and branch
 * to display dynamic student information.
 */
export default function DynamicStudent({ name, department, branch }) {
  return (
    <div style={{
      border: '1px solid #a6e3a1',
      borderRadius: '10px',
      padding: '16px 20px',
      margin: '16px 0',
      backgroundColor: '#181825',
      color: '#cdd6f4',
      textAlign: 'left'
    }}>
      <h3 style={{ color: '#a6e3a1', marginTop: 0 }}>🚀 Dynamic Student Component (Via Props)</h3>
      <p><strong>Name:</strong> {name}</p>
      <p><strong>Department:</strong> {department}</p>
      <p><strong>Branch:</strong> {branch}</p>
    </div>
  );
}
