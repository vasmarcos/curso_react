import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

//Import carpeta components
import NavBar from './components/NavBar.jsx'
import ItemListContainer from './components/ItemListContainer.jsx'

function App() {

  return (
    <div style={{ fontFamily: 'system-ui, Arial, sans-serif' }}>
      {/* NavBar se renderiza en App */}
      <NavBar brand="Caleta Bike Shop" />


      {/* ItemListContainer se renderiza en App con props */}
      <ItemListContainer message="¡Bienvenido/a! a Caleta Bike Shops  🚴‍♀️" />
    </div>
  )
}

export default App
