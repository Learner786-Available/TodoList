// use "rafc" for that
import React from 'react'
import {TodoItem} from "./TodoItem"

export const Todos = (props) => {
  let myStyle = {
    minHeight: "70vh",
    margin: "30px auto"
  }
  return (
    <div className='container' style={myStyle}>
      <h3>Todos List</h3>
      {props.todos.length===0? "No Todos to display": 
      props.todos.map((items)=>{
        return <TodoItem tod={items} key={items.sno} onDelete={props.onDelete}/> // we need a unique key if i use map method to render the list and key is anything which we define in the list e.g here we can take one unique key from these three keys  (sno,title,desc)

        // if we write or add any other things is here we need this tags? "<>...</>"
      })
      }
    </div>
  )
}

// export default Todos
