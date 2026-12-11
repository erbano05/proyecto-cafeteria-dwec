import { useState } from 'react'
import './App.css'

function Cabecera({ nombre }) {
  return (
    <header>
      <h1>{nombre}</h1>
    </header>
  )
}

function Producto({ nombre, precio, descripcion }) {
  return (
    <li><b>{nombre}</b><ul>
      <li>{precio}</li>
      <li>{descripcion}</li>
    </ul></li>
  )
}

function App() {

  return (
    <>
      <Cabecera nombre={"Balmaseda"}/>

      <ul>
        <Producto nombre={"Café solo"} precio={1.2} descripcion={"Un café solo."} />
        <Producto nombre={"Cortado"} precio={1.4} descripcion={"Un cortado."} />
        <Producto nombre={"Té"} precio={1.5} descripcion={"Un té."} />
        <Producto nombre={"Tostada"} precio={2} descripcion={"El avocado-toast de toda la vida."} />
        <Producto nombre={"Zumo de naranja"} precio={2.2} descripcion={"Vitaminas a precio desorbitado."} />
      </ul>
    </>
  )
}

export default App
