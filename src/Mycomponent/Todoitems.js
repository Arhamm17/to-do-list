import React from 'react';

export default function Todoitems({ todos, onDelete }) {
  return (
    <div
      className="todo-item-card"
      style={{
        background: 'rgba(20, 20, 30, 0.6)',
        color: '#e0e0e0',
        borderRadius: '12px',
        padding: '15px 20px',
        margin: '15px 0',
        boxShadow: '0 0 15px rgba(0, 255, 255, 0.1)',
        backdropFilter: 'blur(6px)',
        transition: 'transform 0.2s ease, box-shadow 0.3s ease',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = 'scale(1.02)';
        e.currentTarget.style.boxShadow = '0 0 20px rgba(0, 255, 255, 0.3)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'scale(1)';
        e.currentTarget.style.boxShadow = '0 0 15px rgba(0, 255, 255, 0.1)';
      }}
    >
      <h4 style={{ color: '#7ef9ff', textShadow: '0 0 8px #00f0ff' }}>
        {todos.title}
      </h4>
      <p style={{ color: '#cfcfcf', fontSize: '0.95rem' }}>{todos.desc}</p>
      <button
        className="btn btn-sm"
        onClick={() => {
          onDelete(todos);
        }}
        style={{
          background: 'linear-gradient(90deg, #ff4b2b, #ff416c)',
          color: '#fff',
          border: 'none',
          borderRadius: '8px',
          padding: '5px 12px',
          cursor: 'pointer',
          transition: 'all 0.2s ease',
        }}
        onMouseEnter={(e) => {
          e.target.style.boxShadow = '0 0 10px #ff416c';
        }}
        onMouseLeave={(e) => {
          e.target.style.boxShadow = 'none';
        }}
      >
        Delete
      </button>
    </div>
  );
}
