import React from 'react'

function Button(props) {
  return (
    <div style={{margin:'20px', backgroundColor:'lightgreen', padding:'10px', border:'2px solid green'}}>
        
            {props.children}
            <button onClick={props.handleClick}>{props.text}</button>
        
    </div>
  )
}

export default Button