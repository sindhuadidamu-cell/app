import React, {Component, useState, useEffect} from "react";
import Person from "./Person";
function Names() {
    const [persons, setPersons] = useState([])
    const [firstNameTyping, typingChangedFirstName] = useState("")
    const [lastNameTyping,typingChangedLastName] = useState("")

    const changeStateOfTextFirstName= (f) => {
        typingChangedFirstName(f.target.value)
    } 

    const changeStateOfTextLastName = (l) => {
        typingChangedLastName(l.target.value)
    }
    
    const submitClick = (e) => {
       const newPerson = {firstName: firstNameTyping, lastName: lastNameTyping};
       console.log(persons)
       setPersons([...persons, newPerson ]);
       console.log(persons);
       typingChangedFirstName("")
       typingChangedLastName("")

    }

    return(
        <div>
            
            <h1> This is to print first name and last Name together</h1>
            First Name:<input type="text" value={firstNameTyping} onChange={changeStateOfTextFirstName}/> 
            Last Name : <input type="text" value={lastNameTyping} onChange={changeStateOfTextLastName}/> 
            <button type="submit" onClick={submitClick}>Add</button>
            
            <ul>{
                    persons.map(person => 
                        <Person data={person}/>
                    )
                }
            </ul>
        </div>
    )
}

export default Names