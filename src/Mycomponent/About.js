import React from 'react';

export const About = () => {
  const aboutStyle = {
    background: 'linear-gradient(145deg, #0d0d0d, #1a1a1a)',
    color: '#dcdcdc',
    minHeight: '70vh',
    borderRadius: '16px',
    padding: '40px 25px',
    boxShadow: '0 0 25px rgba(0, 255, 255, 0.1)',
    textAlign: 'center',
    lineHeight: '1.8',
    marginTop: '30px',
  };

  const titleStyle = {
    color: '#00f0ff',
    textShadow: '0 0 10px #00ffff',
    letterSpacing: '1px',
    marginBottom: '20px',
  };

  const paragraphStyle = {
    color: '#a7b8c8',
    fontSize: '1.1rem',
    maxWidth: '700px',
    margin: '0 auto',
  };

  return (
    <div className="container" style={aboutStyle}>
      <h3 style={titleStyle}>🌙 About This App</h3>
      <p style={paragraphStyle}>
        Welcome to <strong style={{ color: '#00ffff' }}>My To-Do List</strong> — a minimalist productivity app
        designed to help you stay organized with style. Built using React, this app
        lets you add, manage, and delete your tasks in a clean, glowing dark theme.
      </p>
      <p style={paragraphStyle}>
        ✨ Simple. Elegant. Functional.  
        Because your productivity deserves a touch of neon.
      </p>
    </div>
  );
};
