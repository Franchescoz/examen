"use client"

import { useState } from "react"

export default function ProfileSelector({perfiles}){
const [nombre,setNombre]= useState("")

const perfilSeleccionado=perfiles.filter(perfil=>perfil.nombre===nombre)
    return<div>
        Duda
        <select  onChange={(e)=>setNombre(e.target.value)}>
            <option  value="">Selecciona un perfil</option>
            { perfiles.map(perfil=><option key={perfil.id} value={perfil.nombre}>{perfil.nombre}</option>)}
        </select>
        {perfilSeleccionado.map(perfil=><div key={perfil.id}>
            <img src={perfil.foto} width={90} height={90}></img>
            <h1>{perfil.nombre}</h1>
            <p>{perfil.rol}</p>
            </div>)}
    </div>
}