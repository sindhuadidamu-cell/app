import React, {Component, useState, useEffect} from "react";

function Person(props) {
    console.log(props);
    return(
        <li> 
            <input type="radio" value={true}/>
            {props.data.firstName}__{props.data.lastName} 
        </li>
    )
}

export default Person