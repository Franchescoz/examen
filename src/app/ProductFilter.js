"use client"

import { useState } from "react"

const listaProductos=[
    {id:1,nombre:"Manzana" , precio:20},
    {id:2,nombre:"Pera" , precio:10},
    {id:3,nombre:"Naranja" , precio:5},
]
export default function ProductFilter(){
const [nuevaListaProductos,setNuevaListaProductos]= useState(listaProductos)
const [nuevPrecio,setNuevoPrecio]=useState(100)


function filtrarprecio(precio){
    setNuevoPrecio(precio)
    
    const listafiltrada=listaProductos.filter(producto=> producto.precio<=precio)

    setNuevaListaProductos(listafiltrada)
}
    return<div>
        {nuevaListaProductos.map(producto=><div key={producto.id}>
            <h2>{producto.nombre}</h2>
            <p>{producto.precio}</p>
            </div>)}
        <input type="range"min={0} max={100}  value={nuevPrecio} onChange={(e)=>filtrarprecio(e.target.value)} ></input>
    </div>
}