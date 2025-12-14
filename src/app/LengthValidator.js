"use client"

import { useState } from "react"

export default function LengthValidator(){

const [texto,setTexto]=useState("")


    return<div>
        <input value={texto} onChange={(e)=>setTexto(e.target.value)}/>
        <p>{texto.length<141?texto.length:"Has superado el limite de 140 "}</p>
        Duda
    </div>
}