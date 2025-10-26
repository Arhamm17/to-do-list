import React from 'react';
import Todoitems from './Todoitems';

export default function Todos(props) {
  const mystyle = {
    minHeight: '70vh',
    background: 'radial-gradient(circle at top, #0f2027, #203a43, #2c5364)',
    color: '#e0e0e0',
    borderRadius: '16px',
    padding: '30px 20px',
    boxShadow: '0 0 25px rgba(0, 255, 255, 0.1)',
    backdropFilter: 'blur(8px)',
    marginTop: '20px',
    transition: 'all 0.3s ease-in-out',
  };

  return (
    <div className="container my-4" style={mystyle}>
      <h3
        className="text-center mb-4"
        style={{
          color: '#7ef9ff',
          textShadow: '0 0 10px #00f0ff',
          letterSpacing: '1px',
        }}
      >
        ✨ TODOS LIST ✨
      </h3>

      {props.todos.length === 0 ? (
        <p
          style={{
            textAlign: 'center',
            color: '#aaa',
            fontStyle: 'italic',
            fontSize: '1.1rem',
          }}
        >
          Your list is empty 🌙 — add a new task above!
        </p>
      ) : (
        props.todos.map((todo) => (
          <Todoitems
            todos={todo}
            key={todo.sno}
            onDelete={props.onDelete}
          />
        ))
      )}
    </div>
  );
}
