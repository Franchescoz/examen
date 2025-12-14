"use client"

import { useState } from "react"



export default function PasswordToggle(){
const [password,setPassword]=useState("text")


function mostrar(){
    if(password==="text"){
        setPassword("password")
    }else{
        setPassword("text")
    }
}
    return<div>
        <input type={password} ></input>
        <button onClick={mostrar}>{password==="text"?"Ocultar":"Mostrar"}</button>
    </div>
}