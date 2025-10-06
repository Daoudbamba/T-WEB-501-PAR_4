import { useState } from 'react'
import './reset.css'
import './App.css'

function Menu({}) {
  return (
    <>
      <header>
        <h1>
          Job-Board
        </h1>
        <input type="text" name="searchBar" id="searchBar" placeholder='Recherche ton annonce !'/>
        <button></button>
      </header>
    </>
  )
}

function App() {

  return (
    <>
      <Menu></Menu>
    </>
  )
}

export default App
