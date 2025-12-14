"use client"

import { useState } from "react"



export default function UnitConverter(){
    const [nuevoNumero,setNuevoNumero]=useState(0)
   

    return<div>
        <input type="number" value={nuevoNumero} onChange={(e)=>setNuevoNumero(e.target.value)}/>
        
        <p>{nuevoNumero}kg = {nuevoNumero*1000}g o {nuevoNumero*2.2}lbs</p>
    </div>
}