import { useEffect, useState } from 'react'
import './App.css'

function Cabecera({ nombre }) {
  return (
    <header>
      <h1>{nombre}</h1>
    </header>
  )
}

function Principal() {
  const [pedido, setPedido] = useState([]);

  const [carta, setCarta] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    async function cargarCarta() {
      try {
        const res = await fetch("/carta.json");

        if (!res.ok) {
          setError(true);
          setCargando(false);
          return;
        }

        const datos = await res.json();
        setCarta(datos);
        setCargando(false);
      } catch {
        setError(true);
        setCargando(false);
      }
    }

    cargarCarta();
  }, []);

  function agregarAlPedido(producto) {
    setPedido([
      ...pedido,
      { id: Date.now(), nombre: producto.nombre, precio: producto.precio }
    ]);
  }

  function quitarDelPedido(id) {
    setPedido(pedido.filter((o) => o.id !== id));
  }

  if (cargando) {
    return <p>Cargando...</p>
  } 
  if (error) {
    return <p>No se ha podido cargar la carta</p>
  }

  return (
    <>
      <ListarCarta carta={carta} onPedir={agregarAlPedido} />

      <Oferta />

      <Pedido pedido={pedido} onQuitar={quitarDelPedido} />
    </>
  )
}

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
  return (
    <>
      <Cabecera nombre={"Balmaseda"} />

      <Principal />
    </>
  );
}

export default App
