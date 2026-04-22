import React from 'react'
import "./footer.css"

export const Footer = () => {
  let footerStyle = {
    // position: "relative",
    // top: "10vh",
    width: "100%",
    backgroundColor: "red"
  }
  return (
    <footer className='text-light' style={footerStyle}>
      <p className="text-center py-3">
      copyright &copy; MyTodosList.com
      </p>
       </footer>
  )
}

