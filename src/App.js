import './App.css';
import Header from "./MyComponents/Header";
import { Todos } from "./MyComponents/Todos"; //if the function is not define with default keyword use {} braces for import
import { Footer } from "./MyComponents/Footer";
import { AddTodo } from "./MyComponents/AddTodo";
import { About } from "./MyComponents/About";
import React, { useState, useEffect } from 'react';
import {
  BrowserRouter as Router,
  Routes,
  Route,
} from "react-router-dom";

function App() {
  let initTodo;
  if (localStorage.getItem("todos") === null) {
    initTodo = []
  }
  else {
    initTodo = JSON.parse(localStorage.getItem("todos"))
  }

  const onDelete = (todo) => {
    console.log("I am delete", todo)

    setTodos(todos.filter((e) => {
      return e !== todo
    }))
    localStorage.setItem("todos", JSON.stringify(todos))
  }
  let sno
  const addTodo = (title, desc) => {
    // console.log("I am adding this todo", title, desc)
    if (todos.length === 0) {
      sno = 0
    }
    else {
      sno = todos[todos.length - 1].sno + 1
    }
    const myTodo = {
      sno: sno,
      title: title,
      desc: desc
    }
    setTodos([...todos, myTodo])
    console.log(myTodo)


  }

  const [todos, setTodos] = useState(initTodo) // This is useStates Hook "setTodos update the todos"
  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos))
  }, [todos])
  return (
    <>
      <Router>

        {/* if we use this title or searchBar anywhere like {props.title} or {props.searchBar}, 
      it means we are passing data (title, boolean values, etc.) from the parent component (App.js) 
      to the child component (Header.js) through props */}

        <Header title="My Todos List" searchBar={false} />

        {/* In React Router v6, <Switch> (Switch is a Router v5 component) is replaced by <Routes> (Routes is v6 component which alternate of switch). 
      Each child must be a <Route> with an "element" prop instead of "render". */}

        <Routes>
          <Route
            path="/"
            element={
              <>
                <AddTodo addTodo={addTodo} />
                <Todos todos={todos} onDelete={onDelete} />
              </>
            }
          />
          <Route path="/about" element={<About />} />
        </Routes>

        <Footer />
      </Router>

    </>
  );
}

export default App;
