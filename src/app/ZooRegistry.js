"use client";
import { useState } from "react";

const animalesIniciales = [
  { id: 1, nombre: "Pepito", especie: "león", edad: 2, habitat: "Selva" },
  { id: 2, nombre: "Juanita", especie: "zebra", edad: 4, habitat: "Selva" },
];
let idCount = 3;

function AnimalCard({ animal }) {
  const [cuidadoEspecial, setCuidadoEspecial] = useState(false);
  return (
    <div>
      <h2>
        {animal.nombre} {cuidadoEspecial ? "Sí Cuidado" : "No cuidado"}
      </h2>
      <p>{animal.especie + ", " + animal.edad + ", " + animal.habitat}</p>
      <button onClick={() => setCuidadoEspecial(!cuidadoEspecial)}>
        {cuidadoEspecial ? "Desmarcar especia" : "Marcar especial"}
      </button>
    </div>
  );
}

export default function ZooRegistry() {
  const [animalList, setAnimalList] = useState(animalesIniciales);
  const [nuevoNombre, setNuevoNombre] = useState("");
  const [nuevaEspecie, setNuevaEspecie] = useState("");
  const [nuevaEdad, setNuevaEdad] = useState(0);
  const [nuevoHabitat, setNuevoHabitat] = useState("");
  const [textoFiltro, setTextoFiltro] = useState("");

  function creaAnimal(e) {
    e.preventDefault();

    if (
      nuevaEdad !== "" &&
      nuevaEspecie !== "" &&
      nuevoNombre !== "" &&
      nuevoHabitat !== ""
    ) {
      const animalNuevo = {
        id: idCount++,
        nombre: nuevoNombre,
        especie: nuevaEspecie,
        edad: nuevaEdad,
        habitat: nuevoHabitat,
      };
      const nuevaListaAnimal = [...animalList, animalNuevo];
      setAnimalList(nuevaListaAnimal);
      setNuevaEdad(0);
      setNuevoNombre("");
      setNuevaEspecie("");
      setNuevoHabitat("");
    } else {
      alert("Alguno de los campos están vacíos");
    }
  }

  let muestraAnimales;

  if (textoFiltro.length == 0) {
    muestraAnimales = animalList.map((animal) => (
      <AnimalCard key={animal.id} animal={animal} />
    ));
  } else {
    muestraAnimales = animalList
      .filter((animal) => animal.nombre.includes(textoFiltro))
      .map((animal) => <AnimalCard key={animal.id} animal={animal} />);
  }

  return (
    <div>
      <form onSubmit={creaAnimal}>
        <label>Nombre:</label>
        <input
          value={nuevoNombre}
          onChange={(e) => setNuevoNombre(e.target.value)}
          type="text"
        />
        <label>Especie:</label>
        <input
          value={nuevaEspecie}
          onChange={(e) => setNuevaEspecie(e.target.value)}
          type="text"
        />
        <label>Edad:</label>
        <input
          value={nuevaEdad}
          onChange={(e) => setNuevaEdad(e.target.value)}
          type="number"
        />
        <label>Hábitat:</label>
        <select onChange={(e) => setNuevoHabitat(e.target.value)}>
          <option value="Sabana">Sabana</option>
          <option value="Selva">Selva</option>
          <option value="Acuático">Acuático</option>
        </select>
        <button type="submit">Agregar</button>
      </form>
      <label>Filtrar: </label>
      <input
        type="text"
        value={textoFiltro}
        onChange={(e) => setTextoFiltro(e.target.value)}
      />
      <ul>{muestraAnimales}</ul>
    </div>
  );
}