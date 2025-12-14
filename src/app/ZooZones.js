
"use client";
import { useState } from "react";

const zonasIniciales = [
  { id: 1, nombre: "Zona 1", continente: "África", bioma: "Selva" },
  { id: 2, nombre: "Zona 2", continente: "Asia", bioma: "Desierto" },
];

function ZoneEntry({ zona, isEditing, onUpdate, modificaZonas }) {
  const [nuevoNombre, setNuevoNombre] = useState(zona.nombre);
  const [nuevoContinente, setNuevoContinente] = useState(zona.continente);
  const [nuevoBioma, setNuevoBioma] = useState(zona.bioma);

  function actualizaZona(e) {
    e.preventDefault();
    const zonaModificada = {
      ...zona,
      nombre: nuevoNombre,
      continente: nuevoContinente,
      bioma: nuevoBioma,
    };

    modificaZonas(zonaModificada);
    onUpdate("");
  }

  if (isEditing) {
    return (
      <form onSubmit={actualizaZona}>
        <label>Nombre: </label>
        <input
          type="text"
          value={nuevoNombre}
          onChange={(e) => setNuevoNombre(e.target.value)}
        />
        <label>Continente: </label>
        <input
          type="text"
          value={nuevoContinente}
          onChange={(e) => setNuevoContinente(e.target.value)}
        />
        <label>Bioma: </label>
        <input
          type="text"
          value={nuevoBioma}
          onChange={(e) => setNuevoBioma(e.target.value)}
        />
        <button>Guardar</button>
        <button onClick={() => onUpdate("")}>Cancelar</button>
      </form>
    );
  } else {
    return (
      <div>
        <h1>{zona.nombre}</h1>
        <p>
          {zona.continente} {zona.bioma}
        </p>
        <button onClick={() => onUpdate(zona.id)}>Editar</button>
      </div>
    );
  }
}

export default function ZooZones() {
  const [zonas, setZonas] = useState(zonasIniciales);
  const [idEditando, setIdEditando] = useState("");

  function modificaZonas(zonaModificada) {
    const nuevasZonas = zonas.map((zona) => {
      if (zona.id === zonaModificada.id) {
        return zonaModificada;
      } else {
        return zona;
      }
    });

    setZonas(nuevasZonas);
  }

  function onUpdate(id) {
    setIdEditando(id);
  }

  return (
    <div>
      {zonas.map((zona) => (
        <ZoneEntry
          key={zona.id}
          isEditing={idEditando == zona.id}
          zona={zona}
          onUpdate={onUpdate}
          modificaZonas={modificaZonas}
        />
      ))}
    </div>
  );
}
