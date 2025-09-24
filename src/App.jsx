import { useState } from "react";
import CrearEnemigo from "./CrearEnemigo";
import ListaEnemigos from "./ListaEnemigos";
import CrearNivel from "./CrearNivel";
import ListaNiveles from "./ListaNiveles";


function App() {
  const [recargarEnemigos, setRecargarEnemigos] = useState(false);
  const [recargarNiveles, setRecargarNiveles] = useState(false);

  const [enemigoEditar, setEnemigoEditar] = useState(null);
  const [nivelEditar, setNivelEditar] = useState(null);

  const [vista, setVista] = useState("enemigos"); 

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>Videojuego</h1>

      <nav style={{ marginBottom: "20px" }}>
        <button onClick={() => setVista("enemigos")}> Enemigos</button>
        <button onClick={() => setVista("niveles")}> Niveles</button>
      </nav>

      {vista === "enemigos" && (
        <>
          <CrearEnemigo
            enemigoEditar={enemigoEditar}
            onGuardado={() => setRecargarEnemigos(!recargarEnemigos)}
            setEnemigoEditar={setEnemigoEditar}
          />
          <ListaEnemigos
            recargar={recargarEnemigos}
            onEditar={setEnemigoEditar}
          />
        </>
      )}

      {vista === "niveles" && (
        <>
          <CrearNivel
            nivelEditar={nivelEditar}
            onGuardado={() => setRecargarNiveles(!recargarNiveles)}
            setNivelEditar={setNivelEditar}
          />
          <ListaNiveles
            recargar={recargarNiveles}
            onEditar={setNivelEditar}
          />
        </>
      )}
    </div>
  );
}

export default App;
