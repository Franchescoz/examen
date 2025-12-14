"use client"

import { useState } from "react"


export default function ScoreAccumulator(){
const [puntuacionTotal,setPuntuacionTotal]= useState(0)
const [puntuacionAnterior,setPuntuacionAnterior]= useState([])

function sumar(valor){
    setPuntuacionTotal(puntuacionTotal+valor)
    setPuntuacionAnterior([...puntuacionAnterior,
        puntuacionTotal])
}

function revertir(){
    if(puntuacionAnterior.length===0)return
    const ultimo=puntuacionAnterior[puntuacionAnterior.length-1]
    setPuntuacionTotal(ultimo)
    setPuntuacionAnterior(puntuacionAnterior.slice(0,-1))
}

    return<div>
        <h2>{puntuacionTotal}</h2>
        <button onClick={()=>sumar(5)}>+5</button>
        <button onClick={()=>sumar(15)}>+15</button>
        <button onClick={()=>sumar(25)}>+25</button>
        <button  onClick={revertir}>Revertir a la ultima</button>
    </div>
}