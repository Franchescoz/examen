"use client"

import { useState } from "react"

export default function ButtonGenerator(){
const [textos,setTextos]=useState([])
const [frase,setFrase]=useState("")

function agregar(){
    const listaTexto=[
        ...textos,
        frase
    ]
    setTextos(listaTexto)
}
    return  <div>
        <input value={frase} onChange={(e)=>setFrase(e.target.value)}/>
        <button onClick={agregar}>Agregar boton</button>
        {
         textos.map((texto,index)=><div key={index}>
                <button onClick={()=>alert(texto)}>{texto}</button>
            </div>)
        }
    </div>
}