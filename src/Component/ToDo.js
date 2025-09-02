import React, {Component,useState,useEffect} from 'react'

function ToDo  ()  {

    const [toDos, setToDos] = useState([]);
    const [typingTodo, setTypingtodo] = useState(""); // currently typing

    const typeChanged = (e) => {
        setTypingtodo(e.target.value)
    }

    const submitClick = (e) => {
        setToDos([...toDos, typingTodo])
        setTypingtodo("")
    }

    return(
        <div>
        <h1 className='my-header'> Welcom to my To-Do App</h1>
         <input type='text' className='text-box' onChange={typeChanged} value={typingTodo}/> 
         <button type='submit' className='my-button' onClick={submitClick}> Add </button>
         <ul className='my-ul'>
            {
                toDos.map(toDo => <li className='my-li'> {toDo} </li>)
            }
         </ul>
        </div>
    )
}

export default ToDo


