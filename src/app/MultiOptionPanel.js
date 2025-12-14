"use client"

import { useState } from "react"

export default function MultiOptionPanel(){
const [opcion,setOpcion]=useState("")



    return<div>
        <label>Terror</label>
        <input name="Categoria" type="radio" value="Terror" checked={opcion==="Terror"} onChange={(e)=>setOpcion(e.target.value)}/>
        <label>Fantasia</label>
        <input name="Categoria" type="radio" value="Fantasia" checked={opcion==="Fantasia"} onChange={(e)=>setOpcion(e.target.value)}/>
        <label>Magia</label>
        <input name="Categoria" type="radio" value="Magia" checked={opcion==="Magia"} onChange={(e)=>setOpcion(e.target.value)}/>

        <p>{opcion!=="Terror"?opcion==="Fantasia"?"Fantasia en todo su esplendor que mas quieres":opcion==="Magia"?"Harry poter y mas series magicas":"":"Peliculas de terror que solo existen en sus idiomas originales"}</p>
    </div>
}