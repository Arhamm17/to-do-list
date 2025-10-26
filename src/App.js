import Header from './Mycomponent/Header';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Todos from './Mycomponent/Todos';
import React, { useState, useEffect } from 'react';
import Footer from './Mycomponent/footer';
import { Addtodo } from './Mycomponent/Addtodo';
import { About } from './Mycomponent/About';
import './App.css';

function App() {
  // 🧠 Initialize todos from localStorage
  let initodo;
  if (localStorage.getItem("todos") === null) {
    initodo = [];
  } else {
    try {
      initodo = JSON.parse(localStorage.getItem("todos"));
    } catch (e) {
      console.error("Invalid JSON in localStorage, clearing...");
      localStorage.removeItem("todos");
      initodo = [];
    }
  }

  const [todos, setTodos] = useState(initodo);

  // 🗑️ Delete todo
  const onDelete = (todo) => {
    console.log("Deleting:", todo);
    const newTodos = todos.filter((e) => e !== todo);
    setTodos(newTodos);
  };

  // ➕ Add new todo
  const addtodo = (title, desc) => {
    console.log("Adding:", title, desc);
    let sno = todos.length === 0 ? 1 : todos[todos.length - 1].sno + 1;
    const myTodo = {
      sno: sno,
      title: title,
      desc: desc
    };
    setTodos([...todos, myTodo]);
  };

  // 💾 Save todos to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  return (
    <>
    <Router>

      <Header title="My TODOLIST" searchbar={true} />
     <Routes>
       <Route path="/" element={
      <>
      <Addtodo addtodo={addtodo} />
      <Todos todos={todos} onDelete={onDelete} />
    </>  
    } />
    <Route path="/about" element={<> <About /></>} />
      </Routes>
      <Footer />
      </Router>
    </>
  );
}

export default App;
