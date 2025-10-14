import { useState } from 'react'
import { useEffect } from 'react'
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

function Card({ info }) {
  return (
    <div className="card">
      <div className="picture">
        <img src="https://imgs.search.brave.com/B7GdOjsZ7EiAG7pnG14FbtgYyHc-V1StJDwHLhxehQc/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9tZWRp/YS5nZXR0eWltYWdl/cy5jb20vaWQvMTA4/NTk3MDU0Mi9mci9w/aG90by93b21hbi1z/aWduaW5nLWpvYi1j/b250cmFjdC5qcGc_/cz02MTJ4NjEyJnc9/MCZrPTIwJmM9anA4/M000U21hd21EMWtM/SlBEU3FkeGlFZ3U2/SW9yRXVGeXBlaERB/OTJwRT0" alt="" />
      </div>
      <div className="presJob">
        <div className="nameJob">
          {info.job}
        </div>
        <div className="companyName">
          {info.company}
        </div>
        <div className="jobDate">
          {info.date}
        </div>
      </div>
    </div>
  )
}

function Listing({ info }) {
  return (
    <main>
      <div className="menu">
        <ul>
          <li>Home</li>
          <li>Mes candidatures</li>
          <li>Mon profil</li>
          <li>Mon entreprise</li>
        </ul>
      </div>
      <div className="list">
        {info.map((inf, index) => {
          return <Card info={inf}></Card>
        })}
      </div>
    </main>
  )
}

function App() {
  const [candid, setCandid] = useState([]);

  const getCandid = function () {
    fetch("/candid.json")
      .then((res) => res.json())
      .then((data) => {
        setCandid(data);
      });
  };

  useEffect(() => {
    getCandid();
  }, []);




  return (
    <>
      <Menu></Menu>
      <Listing info={candid}></Listing>
    </>
  )
}

export default App
