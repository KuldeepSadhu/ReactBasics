import React from 'react';

function A(){
    const name = "Kuldeep Sadhu";
    return (
        <div>
            <h1>Component A</h1>
            <B name={name}/>
        </div>    
    )
}

function B(props){
    return (
        <div>
            <C name={props.name}/>
        </div>
    );
}

function C(props){
    return (
        <div>
            <h1>Component C</h1>
            <p>{props.name}</p>
        </div>
    );
}

export default A;