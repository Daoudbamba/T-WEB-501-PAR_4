import { useState } from 'react'
import { useEffect } from 'react'
import { getJobOffer, getJobCategory, getConnexion } from './api'
import './reset.css'
import './App.css'
import './landscape.css'
import './portrait.css'
import './properties.css'

function Menu({ changeDisplay }) {
  return (
    <>
      <header>
        <div className="test">
          <h1>
            Job-Board
          </h1>
          <input type="text" name="searchBar" id="searchBar" placeholder='Recherche ton annonce !' />
          <div>
          </div>
        </div>
        <div className="menu">
          <ul>
            <li onClick={(e) => changeDisplay("home")}>Home</li>
            <li onClick={(e) => changeDisplay("candidatures")}>Mes candidatures</li>
            <li onClick={(e) => changeDisplay("profil")}>Mon profil</li>
            <li onClick={(e) => changeDisplay("company")}>Mon entreprise</li>
          </ul>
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
          {info.title}
        </div>
        <div className="companyName">
          {info.company.name}
        </div>
        <div className="jobDate">
          {info.date}
        </div>
        <div className="moreInfo">
          <button>Learn more</button>
        </div>
      </div>
    </div>
  )
}

function Home({ info, menu }) {
  function display(div) {
    document.getElementById(div).classList.toggle("display");
  }
  return (
    <>
      <div className="filters">
        <ul className="filterContract" id='filterContract' >
          <h3 onClick={(e) => display("filterContract")}>contract type</h3>
          <label htmlFor="CDI"><input type="radio" name="contract" id="CDI" />CDI</label>
          <label htmlFor="CDD"><input type="radio" name="contract" id="CDD" />CDD</label>
          <label htmlFor="intern"><input type="radio" name="contract" id="intern" />internship</label>
          <label htmlFor="freelance"><input type="radio" name="contract" id="freelance" />freelance</label>
        </ul>
        <ul className='filterCategory' id='filterCategory'>
          <h3 onClick={(e) => display("filterCategory")}>category</h3>
          {menu.map((li, index) => {
            return <label htmlFor={index}><input type="radio" name="category" id={index} />{li.name}</label>
          })}
        </ul>
      </div>
      <div className="list">
        {info.map((inf, index) => {
          return <Card info={inf}></Card>
        })}
      </div>
    </>
  )
}

function Candidatures({ }) {
  return (
    <h1>candidatures</h1>
  )
}

function Profile({ connected }) {


  switch (connected) {
    case true:
      return <>
        <div className="profil">
          <h2>My profil</h2>
          <div className="mainContent">
            <div className="filters">
              <ul className="filterContract display" id='filterContract' >
                <button>Profil</button>
                <button>My CV</button>
              </ul>
            </div>
          </div>
        </div>
      </>

    case false:
      return <>
        <div className="logIn">
          <h2>Log in</h2>
          <div className="form">
            <input type="text" name="email adress" id="mail" placeholder='type your email' />
            <input type="text" name="password" id="password" placeholder='type your password' />
            <button onClick={() => getConnexion(document.getElementById("mail").value, document.getElementById("password").value)}>Log in</button>
          </div>
        </div>
      </>
  }
}

function Company({ }) {
  return (
    <h1>Company</h1>
  )
}

function Listing({ info, menu, display, connected }) {
  switch (display) {
    case "home":
      return (<main><Home info={info} menu={menu}></Home></main>)

    case "candidatures":
      return (
        <main>
          <Candidatures></Candidatures>
        </main>
      )

    case "profil":
      return (
        <main>
          <Profile connected={connected}></Profile>
        </main>
      )

    case "company":
      return (
        <main>
          <Company></Company>
        </main>
      )
  }
}

function App() {
  const [candid, setCandid] = useState([]);
  const [category, setCategory] = useState([]);
  const [display, setDisplay] = useState("home");
  const [connected, setConnected] = useState(false);

  const changeDisplay = (e) => {
    setDisplay(e);
  }

  useEffect(() => {
    let ignore = false;
    if (!ignore) {
      getJobOffer().then((data) => {
        setCandid(data.result);
      });
      getJobCategory().then((data) => {
        setCategory(data);
      });
    }



    return () => {
      ignore = true;
    };
  }, []);

  return (
    <>
      <Menu changeDisplay={(e) => changeDisplay(e)}></Menu>
      <Listing info={candid} menu={category} display={display} connected={connected}></Listing>
    </>
  )
}

export default App
