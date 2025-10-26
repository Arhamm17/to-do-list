import React from "react";

export default function Footer() {
  const footerStyle = {
    position: "relative",
    top: "70vh",
    bottom: "0",
    width: "100%",
    backgroundColor: "#0a0a0a",
    color: "#00ffff",
    textShadow: "0 0 8px #00ffff55",
    textAlign: "center",
    padding: "12px 0",
    fontFamily: "'Poppins', sans-serif",
    borderTop: "1px solid #111",
    boxShadow: "0 0 20px #8000ff33",
    transition: "all 0.3s ease",
  };

  return (
    <footer style={footerStyle}>
      <p
        style={{
          margin: 0,
          fontSize: "0.95rem",
          letterSpacing: "0.5px",
        }}
      >
        © 2025 <span style={{ color: "#8000ff" }}>MyToDoList.com</span> — Stay
        productive ✨
      </p>
    </footer>
  );
}
