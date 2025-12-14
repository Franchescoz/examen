"use client"

import { useState } from "react"


export default function FactorialCalculator(){
const [numeroFactory,setNumeroFactory]=useState(0)
let multiplicacion=1
{
    for(let i=1;i<=numeroFactory;i++){
        multiplicacion=multiplicacion*i
    }
}

    return<div>
        <input type="number" value={numeroFactory} onChange={(e)=>setNumeroFactory(e.target.value)} />
        <p>{multiplicacion}</p>
    </div>
}