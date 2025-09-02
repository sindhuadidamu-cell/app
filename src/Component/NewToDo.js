import React, {Component,useState} from "react";
import Hovered from './Hovered';

function NewToDo() {
    const [newList, setNewList] = useState([])
    const [toDos, setToDos] = useState ("")
    const [priority, setPriority] = useState("")
    const [isHovered, setIsHovered] = useState(false)

    const handleMouseEnter = () => {
        setIsHovered(true)
    }

    const handleMouseLeave = () => {
        setIsHovered(false)
    }

    const changedToDos = (e)=> {
        setToDos(e.target.value)
    }

    const valueChanged = () => {
        const newtodo = {toDos: toDos , priority: priority}
        setNewList([...newList, newtodo])
        setToDos("")
        setPriority("")
    }

    const changedPriority = (f) => {
        setPriority(f.target.value)
    }

return(
    <div>
        <h1 onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave} 
        className = {isHovered ? "hovered" : "not-hovered"}> Creating a basic To-do List </h1>
        {isHovered ? <Hovered/> : null}
        <input type="text"  value={toDos} onChange={changedToDos}/>
        <select value= {priority} onChange={changedPriority}>
            <option value= ""> select priority</option>
            <option value= "low"> Low </option>
            <option value= "Medium"> Medium </option>
            <option value= "High"> High </option>
            </select>;
        <button type="submit" onClick={valueChanged}> Add</button>

        <ul>{

            newList.map(list => <li> {list.toDos} {list.priority} </li>)

            }
            
        </ul>
    </div>
)
}

export default NewToDo