import { useState, useEffect } from "react";

function CrearEnemigo({ enemigoEditar, onGuardado, setEnemigoEditar }) {
  const [nombre, setNombre] = useState("");
  const [tipo, setTipo] = useState("");
  const [vida, setVida] = useState("");
  const [ataque, setAtaque] = useState("");

  const API_URL = 'https://skojryaxbquqtwvuyhfv.supabase.co/rest/v1/enemigo';
  const API_KEY ="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNrb2pyeWF4YnF1cXR3dnV5aGZ2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTc1MTQ0MTUsImV4cCI6MjA3MzA5MDQxNX0.nZMSWKNIve_UmSe1KEehy9ocL2FIR25QflnccDRQ998";

  useEffect(() => {
    if (enemigoEditar) {
      setNombre(enemigoEditar.nombre);
      setTipo(enemigoEditar.tipo);
      setVida(enemigoEditar.vida);
      setAtaque(enemigoEditar.ataque);
    }
  }, [enemigoEditar]);

  async function guardar(e) {
    e.preventDefault();
    const datos = { nombre, tipo, vida, ataque };

    if (enemigoEditar) {
   
      await fetch(`${API_URL}?id_enemigo=eq.${enemigoEditar.id_enemigo}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          apikey: 'https://skojryaxbquqtwvuyhfv.supabase.co/rest/v1/enemigo?some_column=eq.someValue',
          Authorization: 'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNrb2pyeWF4YnF1cXR3dnV5aGZ2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTc1MTQ0MTUsImV4cCI6MjA3MzA5MDQxNX0.nZMSWKNIve_UmSe1KEehy9ocL2FIR25QflnccDRQ998',
        },
        body: JSON.stringify(datos),
      });
      alert("Enemigo actualizado ✅");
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
      alert("Enemigo creado ✅");
    }

    limpiar();
    setEnemigoEditar(null);
    onGuardado();
  }

  function limpiar() {
    setNombre("");
    setTipo("");
    setVida("");
    setAtaque("");
  }

  return (
    <div>
      <h2>{enemigoEditar ? "Editar Enemigo" : "Crear Enemigo"}</h2>
      <form onSubmit={guardar}>
        <input type="text"placeholder="Nombre"value={nombre}onChange={(e) => setNombre(e.target.value)}required
        />
        <input type="text"placeholder="Tipo"value={tipo}onChange={(e) => setTipo(e.target.value)}required
        />
        <input type="number"placeholder="Vida"value={vida}onChange={(e) => setVida(e.target.value)}required
        />
        <input type="number"placeholder="Ataque"value={ataque}onChange={(e) => setAtaque(e.target.value)}required
        />
        <button type="submit">
          {enemigoEditar ? "Actualizar" : "Guardar"}
        </button>
      </form>
    </div>
  );
}

export default CrearEnemigo;
