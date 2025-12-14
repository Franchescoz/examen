"use client"

import { useState } from "react"

const listaProductos=[
    {id:1 , nombre:"Manzana" , cantidad:6},
    {id:2 , nombre:"Pera" , cantidad:3},
    {id:3 , nombre:"Naranja" , cantidad:9}
]
let id=4
export default function InventoryManager(){
const [nuevaListaProductos,setNuevaListaProductos]= useState(listaProductos)
const [nuevoNombre,setNuevoNombre]=useState("")
const [nuevoCantidad,setNuevoCantidad]=useState("")


function disminuir(id){
   
const listaMenosProductos=nuevaListaProductos.map(producto =>{
    if(producto.id==id){
        if(producto.cantidad>0){
            return{
            ...producto,
            cantidad:producto.cantidad-1
        }
        }else{
            return producto
        }
        
    }else{
        return producto
    }
})
setNuevaListaProductos(listaMenosProductos)
}
function eliminar(id){
    const listafiltrada=nuevaListaProductos.filter(producto=>producto.id!=id)

    setNuevaListaProductos(listafiltrada)
}
function agregar(e){
    e.preventDefault()
const nuevoproducto=[
    ...nuevaListaProductos,
    {
        id:id+1,
        nombre:nuevoNombre,
        cantidad:nuevoCantidad
    }
]
setNuevaListaProductos(nuevoproducto)
}

    return<div>
        <h1>Lista de productos</h1>
        {nuevaListaProductos.map(producto=> <div key={producto.id}>
                <h2>{producto.nombre}</h2>
                <p>{producto.cantidad}</p>
                <button onClick={()=>disminuir(producto.id)}>-1</button>
                <button onClick={()=>eliminar(producto.id)} disabled={producto.cantidad>0}>Eliminar</button>
            </div>
        )}
        <form onSubmit={agregar}>
            <h1>Agregar producto</h1>
            <input value={nuevoNombre} onChange={(e)=>setNuevoNombre(e.target.value)}></input>
            <input value={nuevoCantidad} onChange={(e)=>setNuevoCantidad(e.target.value)}></input>
            <button type="submit">agregar</button>
        </form>
    </div>
}