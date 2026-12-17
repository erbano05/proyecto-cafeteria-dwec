import { useState } from 'react'
import './App.css'

function Cabecera({ nombre }) {
  return (
    <header>
      <h1>{nombre}</h1>
    </header>
  )
}

function ListarCarta() {
  const carta = [
    { id: 1, nombre: "Café solo", precio: 1.2, descripcion: "Un café solo." },
    { id: 2, nombre: "Cortado", precio: 1.4, descripcion: "Un cortado." },
    { id: 3, nombre: "Té", precio: 1.5, descripcion: "Un té." },
    { id: 4, nombre: "Tostada", precio: 2, descripcion: "El avocado-toast de toda la vida." },
    { id: 5, nombre: "Zumo de naranja", precio: 2.2, descripcion: "Vitaminas a precio desorbitado." }
  ];

  return (
    <>
      <h2>Carta</h2>
      <ul>
        {carta.map((p) => {
          return(
            <li key={p.id}>{p.nombre}<ul>
              <li>ID: {p.id}</li>  
              <li>Precio: {Number(p.precio).toLocaleString('es-ES', {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2
              })}€</li>
              <li>Descripción: {p.descripcion}</li>
            </ul></li>
          );
        })}
      </ul>
    </>
  );
}

function Oferta() {
  const [oferta, setOferta] = useState(false);
  return (
    <div>
      <button onClick={() => setOferta(!oferta)}>
        {oferta ? "Ocultar oferta" : "Mostrar oferta"}
      </button>
      <p>{oferta && "Oferta: el segundo café sale a mitad de precio"}</p>
    </div>
  )
}

function App() {
  return (
    <>
      <Cabecera nombre={"Balmaseda"}/>

      <ListarCarta />

      <Oferta />
    </>
  );
}

export default App
