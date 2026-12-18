import { useState } from 'react'
import './App.css'

function Cabecera({ nombre }) {
  return (
    <header>
      <h1>{nombre}</h1>
    </header>
  )
}

const carta = [
  { id: 1, nombre: "Café solo", precio: 1.2, descripcion: "Un café solo." },
  { id: 2, nombre: "Cortado", precio: 1.4, descripcion: "Un cortado." },
  { id: 3, nombre: "Té", precio: 1.5, descripcion: "Un té." },
  { id: 4, nombre: "Tostada", precio: 2, descripcion: "El avocado-toast de toda la vida." },
  { id: 5, nombre: "Zumo de naranja", precio: 2.2, descripcion: "Vitaminas a precio desorbitado." }
];

function ListarCarta({ carta, onPedir }) {
  return (
    <div>
      <h2>Carta</h2>
      <ul>
        {carta.map((p) => (
          <li key={p.id}>
            {p.nombre}
            <ul>
              <li>ID: {p.id}</li>
              <li>
                Precio: {Number(p.precio).toLocaleString('es-ES', {
                  minimumFractionDigits: 2,
                  maximumFractionDigits: 2
                })}€
              </li>
              <li>Descripción: {p.descripcion}</li>
              <li>
                <button onClick={() => onPedir(p)}>
                  Pedir
                </button>
              </li>
            </ul>
          </li>
        ))}
      </ul>
    </div>
  )
}

function Oferta() {
  const [oferta, setOferta] = useState(false);
  return (
    <div>
      <button onClick={() => setOferta(!oferta)}>
        {oferta ? "Ocultar oferta" : "Mostrar oferta"}
      </button>
      {oferta && <p>Oferta: el segundo café sale a mitad de precio</p>}
    </div>
  )
}

function Pedido({ pedido, onQuitar }) {
  const [nombre, setNombre] = useState("");
  const [nota, setNota] = useState("");
  const [dueno, setDueno] = useState("");

  function enviar(e) {
    e.preventDefault();
    const nombreRecortado = nombre.trim();

    if (nombreRecortado === "") {
      return;
    }

    setDueno(nombreRecortado);
    setNombre("");
    setNota("");
  }

  return (
    <div>
      <form onSubmit={enviar}>
        <label htmlFor="nombre">Nombre: </label>
        <input
          type="text"
          id="nombre"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
        />

        <label htmlFor="nota"> Nota: </label>
        <input
          type="text"
          id="nota"
          value={nota}
          onChange={(e) => setNota(e.target.value)}
        />
        <p>Caracteres: {nota.length}</p>

        <button type="submit">Enviar</button>
      </form>

      {dueno !== "" && <p>Pedido de {dueno}</p>}

      {pedido.length > 0 && (
        <>
          <h3>Pedido</h3>
          <ul>
            {pedido.map((p) => (
              <li key={p.id}>
                {p.nombre} - {Number(p.precio).toLocaleString('es-ES', {
                  minimumFractionDigits: 2,
                  maximumFractionDigits: 2
                })}€
                <button onClick={() => onQuitar(p.id)}>
                  Quitar
                </button>
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  )
}

function App() {
  const [pedido, setPedido] = useState([]);

  function agregarAlPedido(producto) {
    setPedido([
      ...pedido,
      { id: Date.now(), nombre: producto.nombre, precio: producto.precio }
    ]);
  }

  function quitarDelPedido(id) {
    setPedido(pedido.filter((o) => o.id !== id));
  }

  return (
    <>
      <Cabecera nombre={"Balmaseda"} />

      <ListarCarta carta={carta} onPedir={agregarAlPedido} />

      <Oferta />

      <Pedido pedido={pedido} onQuitar={quitarDelPedido} />
    </>
  );
}

export default App
