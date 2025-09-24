import { useState } from "react";

function CrearNivel({ nivelEditar, onGuardado, setNivelEditar }) {
  const [nombre, setNombre] = useState("");
  const [descripcion, setDescripcion] = useState("");
  const [dificultad, setDificultad] = useState("");

  const API_URL = "https://skojryaxbquqtwvuyhfv.supabase.co/rest/v1/nivel";
  const API_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNrb2pyeWF4YnF1cXR3dnV5aGZ2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTc1MTQ0MTUsImV4cCI6MjA3MzA5MDQxNX0.nZMSWKNIve_UmSe1KEehy9ocL2FIR25QflnccDRQ998"; // ⬅️ Reemplaza con tu API KEY

  async function guardar(e) {
    e.preventDefault();
    const datos = { nombre, descripcion, dificultad };

    if (nivelEditar) {

      await fetch(`${API_URL}?id_nivel=eq.${nivelEditar.id_nivel}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          apikey: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNrb2pyeWF4YnF1cXR3dnV5aGZ2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTc1MTQ0MTUsImV4cCI6MjA3MzA5MDQxNX0.nZMSWKNIve_UmSe1KEehy9ocL2FIR25QflnccDRQ998",
          Authorization: "BearereyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNrb2pyeWF4YnF1cXR3dnV5aGZ2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTc1MTQ0MTUsImV4cCI6MjA3MzA5MDQxNX0.nZMSWKNIve_UmSe1KEehy9ocL2FIR25QflnccDRQ998",
        },
        body: JSON.stringify(datos),
      });
      alert("Nivel actualizado ✅");
    } else {

      await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          apikey: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNrb2pyeWF4YnF1cXR3dnV5aGZ2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTc1MTQ0MTUsImV4cCI6MjA3MzA5MDQxNX0.nZMSWKNIve_UmSe1KEehy9ocL2FIR25QflnccDRQ998",
          Authorization: "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNrb2pyeWF4YnF1cXR3dnV5aGZ2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTc1MTQ0MTUsImV4cCI6MjA3MzA5MDQxNX0.nZMSWKNIve_UmSe1KEehy9ocL2FIR25QflnccDRQ998",
        },
        body: JSON.stringify(datos),
      });
      alert("Nivel creado ✅");
    }

    limpiar();
    setNivelEditar(null);
    onGuardado();
  }

  function limpiar() {
    setNombre("");
    setDescripcion("");
    setDificultad("");
  }

  return (
    <div >
      <h2>{nivelEditar ? "Editar Nivel" : "Crear Nivel"}</h2>
      <form onSubmit={guardar}>
        <input type="text"placeholder="Nombre"value={nombre}onChange={(e) => setNombre(e.target.value)}required
        />
        <input type="text"placeholder="Descripción"value={descripcion}onChange={(e) => setDescripcion(e.target.value)}required
        />
        <input type="text"placeholder="Dificultad"value={dificultad}onChange={(e) => setDificultad(e.target.value)}required
        />
        <button type="submit">
          {nivelEditar ? "Actualizar" : "Guardar"}
        </button>
      </form>
    </div>
  );
}

export default CrearNivel;
