import { useEffect, useState } from "react";

function ListaEnemigos({ recargar, onEditar }) {
  const [enemigos, setEnemigos] = useState([]);

  const API_URL = 'https://skojryaxbquqtwvuyhfv.supabase.co/rest/v1/enemigo' ;

  const API_KEY ='eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNrb2pyeWF4YnF1cXR3dnV5aGZ2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTc1MTQ0MTUsImV4cCI6MjA3MzA5MDQxNX0.nZMSWKNIve_UmSe1KEehy9ocL2FIR25QflnccDRQ998';

  useEffect(() => {
    fetch(`${API_URL}?select=*`, {
      headers: {
        apikey: API_KEY,
        Authorization: `Bearer ${API_KEY}`,
      },
    })
      .then((res) => res.json())
      .then((data) => setEnemigos(data));
  }, [recargar]);

  async function eliminar(id) {
    await fetch(`${API_URL}?id_enemigo=eq.${id}`, {
      method: "DELETE",
      headers: {
        apikey: 'https://skojryaxbquqtwvuyhfv.supabase.co/rest/v1/enemigo?some_column=eq.someValue',
        Authorization: "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNrb2pyeWF4YnF1cXR3dnV5aGZ2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTc1MTQ0MTUsImV4cCI6MjA3MzA5MDQxNX0.nZMSWKNIve_UmSe1KEehy9ocL2FIR25QflnccDRQ998",
      },
    });
    setEnemigos(enemigos.filter((e) => e.id_enemigo !== id));
  }

  async function actualizarVida(id) {
    await fetch(`${API_URL}?id_enemigo=eq.${id}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        apikey: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNrb2pyeWF4YnF1cXR3dnV5aGZ2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTc1MTQ0MTUsImV4cCI6MjA3MzA5MDQxNX0.nZMSWKNIve_UmSe1KEehy9ocL2FIR25QflnccDRQ998",
        Authorization: "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNrb2pyeWF4YnF1cXR3dnV5aGZ2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTc1MTQ0MTUsImV4cCI6MjA3MzA5MDQxNX0.nZMSWKNIve_UmSe1KEehy9ocL2FIR25QflnccDRQ998",
      },
      body: JSON.stringify({ vida: 999999999 }),
    });
    alert("Vida actualizada ✅");
  }

  return (
    <div>
      <h2>Lista de Enemigos</h2>
      <table border="1" cellPadding="8">
        <thead>
          <tr>
            <th>ID</th>
            <th>Nombre</th>
            <th>Tipo</th>
            <th>Vida</th>
            <th>Ataque</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {enemigos.map((enemigo) => (
            <tr key={enemigo.id_enemigo}>
              <td>{enemigo.id_enemigo}</td>
              <td>{enemigo.nombre}</td>
              <td>{enemigo.tipo}</td>
              <td>{enemigo.vida}</td>
              <td>{enemigo.ataque}</td>
              <td>
                <button onClick={() => onEditar(enemigo)}> Actualizar</button>
                <button onClick={() => actualizarVida(enemigo.id_enemigo)}>
                   Vida
                </button>
                <button onClick={() => eliminar(enemigo.id_enemigo)}>
                   Eliminar
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ListaEnemigos;
