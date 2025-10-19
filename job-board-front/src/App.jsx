import { useState } from 'react'
import { useEffect } from 'react'
import { getJobOffer, getJobCategory, getConnexion, makeRequest, getProfil, modifyProfil , getJobOfferCategoryFilter} from './api'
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

function Card({ info, changeDisplay }) {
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
          {info.description}
        </div>
        <div className="jobDate">
          {info.date}
        </div>
        <div className="moreInfo">
          <button onClick={(e) => changeDisplay("learnMore")}>Learn more</button>
        </div>
      </div>
    </div>
  )
}

function Home({ info, menu, changeDisplay }) {
  const [displayAside, setDisplayAside] = useState("asideSection")
  function display(div) {
    document.getElementById(div).classList.toggle("display");
  }



  return (
    <>
      <div id='asideSection' className="filters">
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
          return <Card info={inf} changeDisplay={(e) => changeDisplay(e)}></Card>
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

function LogIn({ }) {
  return (
    <>
      <div className="logIn">
        <h2>Log in</h2>
        <div className="form">
          <input type="text" name="email adress" id="mail" placeholder='type your email' />
          <input type="text" name="password" id="password" placeholder='type your password' />
          <button onClick={() => getConnexion(document.getElementById("mail").value, document.getElementById("password").value)}>Log in</button>
        </div>
      </div>
    </>
  )
}

function Profile({ }) {
  let [isConnected, setIsConnected] = useState(false);
  let [profile, setProfile] = useState([]);

  useEffect(() => {
    makeRequest().then((response) => {
      setIsConnected(response.ok);
    });
  });

  useEffect(() => {
    getProfil().then((response) => {
      setProfile(response)
    })
  }, [isConnected])

  const confirm = () => {
    let button = document.getElementById("confirmation")
    button.setAttribute("class" , "display")
  }

  const sendConfirm = () => {
    let email = document.getElementById("email").value;
    let first = document.getElementById("first_name").value;
    let last = document.getElementById("last_name").value;
    let phone = document.getElementById("phone").value;

    modifyProfil(email, first, last, phone)
  }

  switch (isConnected) {
    case true:
      return <>
        <div className="profil">
          <h2>My profil</h2>
          <div className="mainContent">
            <div className="contentProfil">
              <ul className="persoInformation">
                <label htmlFor="email"><h4>email :</h4><input onChange={() => confirm()} type="email" placeholder={profile.email} id="email" /></label>
                <label htmlFor="first_name"><h4>first name :</h4><input onChange={() => confirm()} type="text" placeholder={profile.first_name} id="first_name" /></label>
                <label htmlFor="last_name"><h4>last name :</h4><input onChange={() => confirm()} type="text" placeholder={profile.last_name} id="last_name" /></label>
                <label htmlFor="phone"><h4>phone number</h4><input onChange={() => confirm()} type="tel" placeholder={profile.phone} id="phone" /></label>
              </ul>
              <div id="confirmation">
                <button onClick={() => sendConfirm()} className="confirmButton">
                  confirm
                </button>
                <button onClick={() => sendConfirm()} className="buttonLogOut">
                  Log out
                </button>
              </div>
              </div>
          </div>
        </div>
      </>

    case false:
      return (<LogIn></LogIn>)
  }
}

function Company({ }) {
  return (
    <h1>Company</h1>
  )
}

function LearnMore ({}) {
  return(
    <>
      <h1>test</h1>
    </>
  )
}

function Listing({ info, menu, display, changeDisplay }) {
  switch (display) {
    case "home":
      return (<main><Home info={info} menu={menu} changeDisplay={(e) => changeDisplay(e)}></Home></main>)

    case "candidatures":
      return (
        <main>
          <Candidatures></Candidatures>
        </main>
      )

    case "profil":
      return (
        <main>
          <Profile></Profile>
        </main>
      )

    case "company":
      return (
        <main>
          <Company></Company>
        </main>
      )

      case "learnMore":
        return (
          <main>
            <LearnMore></LearnMore>
          </main>
        )
  }
}

function App() {
  const [candid, setCandid] = useState([]);
  const [category, setCategory] = useState([]);
  const [display, setDisplay] = useState("home");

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
      <Listing info={candid} menu={category} display={display} changeDisplay={(e) => changeDisplay(e)}></Listing>
    </>
  )
}

export default App