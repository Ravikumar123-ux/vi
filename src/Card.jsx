import React from 'react'

function Card(props) {
  return (
    <div className='card'>
       <h1>{props.title} </h1> 
        <p>{props.name}</p>
        {props.children}
        <h1>hello</h1>
    </div>
  )
}

export default Card