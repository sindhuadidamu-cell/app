import React, {Component,useState} from "react";
import Person from "./Person";
function List() {
    const [persons,setPersons] = useState([])
    const [firstName, setFirstName] = useState("")
    const [lastName, setLastName] = useState("")
    const [isHovered, setIsHovered] = useState (false)

    const handleMouseEnter = () => {
        setIsHovered(true)
    }

    const handleMouseLeave = () => {
        setIsHovered(false)
    }


    const submitClick =() => {
        const newPerson = {firstName: firstName , lastName: lastName}
        setPersons([...persons,newPerson])
        console.log(persons)
        setFirstName("")
        setLastName("")
        console.log("printing persons state");
        console.log(persons)
    }

    const changedFirstName =(e) => {
        setFirstName (e.target.value)

    }

    const ChangedLastName = (f) => {
        setLastName (f.target.value)
    }

return(
    <div>
    <h1 onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}>Adding Firstname and Lastname in List</h1>
    {isHovered ? <div className="alert alert-warning my-notification"> is Hovered </div>: null}
    <input type="text" value={firstName} onChange={changedFirstName}/>
    <input type="text" value={lastName} onChange={ChangedLastName}/>
    <button type="submit" onClick={submitClick}>Add</button>

    <ul>
        {
         persons.map(person => <li> {person.firstName} {person.lastName}</li>)
        }
    </ul>

    </div>

   
)
}

export default List