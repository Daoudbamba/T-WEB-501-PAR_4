import { useState } from 'react'
import './reset.css'
import './App.css'
import './landscape.css'
import './portrait.css'
import './properties.css'

function Menu({ }) {
  return (
    <>
      <header>
        <h1>
          Job-Board
        </h1>
        <input type="text" name="searchBar" id="searchBar" placeholder='Recherche ton annonce !' />
        <div>
          <button>+</button>
        </div>
      </header>
    </>
  )
}

function Listing ({}) {
  return (
    <>
    <div className="listing">
      
    </div>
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
