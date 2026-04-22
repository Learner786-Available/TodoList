import React from 'react'

export const TodoItem = ({tod, onDelete}) => {
  return (
    <div>
      {/* <h4>{tod.sno}</h4> */}
      <h5>{tod.title}</h5>
      <p>{tod.desc}</p>
      <button className='btn btn-sm btn-danger' onClick={ ()=> {onDelete(tod)}}>Delete</button> <hr/>
    </div>
  )
}

// export default TodoItem
