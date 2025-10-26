import React, { useState } from "react";

export const Addtodo = ({ addtodo }) => {
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");

  const submit = (e) => {
    e.preventDefault();
    if (!title || !desc) {
      alert("Please fill both fields: title and description!");
      return;
    }
    addtodo(title, desc);
    setTitle("");
    setDesc("");
  };

  const formStyle = {
    backgroundColor: "#0a0a0a",
    color: "#00ffff",
    padding: "25px",
    borderRadius: "12px",
    boxShadow: "0 0 20px #8000ff33",
    maxWidth: "600px",
    margin: "40px auto",
    fontFamily: "'Poppins', sans-serif",
  };

  const inputStyle = {
    backgroundColor: "#1a1a1a",
    color: "#fff",
    border: "1px solid #00ffff55",
    borderRadius: "8px",
    boxShadow: "0 0 5px #00ffff33",
  };

  const buttonStyle = {
    backgroundColor: "#00ffff33",
    border: "1px solid #00ffff",
    color: "#00ffff",
    borderRadius: "8px",
    padding: "8px 18px",
    fontWeight: "bold",
    boxShadow: "0 0 8px #00ffff44",
    transition: "all 0.3s ease",
  };

  return (
    <div className="container">
      <form onSubmit={submit} style={formStyle}>
        <h3
          className="text-center mb-4"
          style={{ textShadow: "0 0 10px #00ffff88" }}
        >
          Add a To-Do
        </h3>

        <div className="mb-3">
          <label htmlFor="title" className="form-label" style={{ color: "#fff" }}>
            To-Do Title
          </label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="form-control"
            id="title"
            style={inputStyle}
          />
        </div>

        <div className="mb-3">
          <label htmlFor="desc" className="form-label" style={{ color: "#fff" }}>
            Description
          </label>
          <input
            type="text"
            value={desc}
            onChange={(e) => setDesc(e.target.value)}
            className="form-control"
            id="desc"
            style={inputStyle}
          />
        </div>

        <div className="text-center">
          <button
            type="submit"
            className="btn btn-success btn-sm"
            style={buttonStyle}
            onMouseOver={(e) => {
              e.target.style.backgroundColor = "#00ffff";
              e.target.style.color = "#0a0a0a";
              e.target.style.boxShadow = "0 0 12px #00ffffaa";
            }}
            onMouseOut={(e) => {
              e.target.style.backgroundColor = "#00ffff33";
              e.target.style.color = "#00ffff";
              e.target.style.boxShadow = "0 0 8px #00ffff44";
            }}
          >
            Submit
          </button>
        </div>
      </form>
    </div>
  );
};
