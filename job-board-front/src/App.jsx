import { useState } from 'react'
import { useEffect } from 'react'
import { getJobOffer, getJobCategory, getConnexion, makeRequest, getProfil, modifyProfil, getJobOfferDetails, postCandidature, getMyApply, deconnexion, insc } from './api'
import './reset.css'
import './App.css'
import './landscape.css'
import './portrait.css'
import './properties.css'

function Menu({ changeDisplay, profil }) {
  const Etp = () => {
    if (profil.length > 0) {
      if (profil.Company) {
        return (<li onClick={(e) => changeDisplay("company")}>Mon entreprise</li>)
      } else {
        console.log(profil)
      }
    } else {
      return
    }
  }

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
            {<Etp></Etp>}
          </ul>
        </div>
      </header>
    </>
  )
}

function Card({ info, changeDisplay, idCard }) {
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
          <button onClick={(e) => {
            idCard(info.id)
            changeDisplay("learnMore")
          }}>Learn more</button>
        </div>
      </div>
    </div>
  )
}

function Home({ info, menu, changeDisplay, idCard }) {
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
          return <Card info={inf} changeDisplay={(e) => changeDisplay(e)} idCard={(e) => idCard(e)}></Card>
        })}
      </div>
    </>
  )
}

function Candidatures({ changeDisplay }) {
  const [myApply, setMyApply] = useState([])
  const [isConnected, setIsConnected] = useState(false);

  useEffect(() => {
    getMyApply().then((data) => {
      setMyApply(data.result);
    });

    makeRequest().then((response) => {
      setIsConnected(response.ok);
    });
  }, []);



  function ContractType({ id }) {
    switch (id) {
      case 0:
        return ("CDI")
      case 1:
        return ("CDD")
      case 2:
        return ("internship")
      case 3:
        return ("freelance")
    }
  }

  switch (isConnected) {
    case true:
      if (myApply.length > 0) {
        return (
          <div className="apply">
            <h2>My Apply</h2>
            <div className="list">
              {myApply.map((apply, index) => {
                return (
                  <div className="card">
                    <div className="picture">
                      <img src="https://imgs.search.brave.com/B7GdOjsZ7EiAG7pnG14FbtgYyHc-V1StJDwHLhxehQc/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9tZWRp/YS5nZXR0eWltYWdl/cy5jb20vaWQvMTA4/NTk3MDU0Mi9mci9w/aG90by93b21hbi1z/aWduaW5nLWpvYi1j/b250cmFjdC5qcGc_/cz02MTJ4NjEyJnc9/MCZrPTIwJmM9anA4/M000U21hd21EMWtM/SlBEU3FkeGlFZ3U2/SW9yRXVGeXBlaERB/OTJwRT0" alt="" />
                    </div>
                    <div className="presJob">
                      <div className="nameJob">
                        {apply.job_offer.title}
                      </div>
                      <div className="companyName">
                        {<ContractType id={apply.job_offer.contract_type}></ContractType>}
                      </div>
                      <div className="jobDate">
                        applied at : {apply.applied_at}
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        )
      }
    case false:
      return (<LogIn changeDisplay={(e) => changeDisplay(e)}></LogIn>)
  }



}

function Register({ changeDisplay }) {
  return (
    <>
      <div className="logIn">
        <h2>Register</h2>
        <div className="form">
          <input type="text" name="email adress" id="mail" placeholder='type your email' />
          <input type="text" name="password" id="password" placeholder='type your password' />
          <input type="text" name="phone" id="phone_number" placeholder='enter your phone'/>
          <input type="text" name="firstName" id="firstName" placeholder='enter your first name'/>
          <input type="text" name="lastName" id="lastName" placeholder='enter your last name'/>
          <input type="text" name="bio" id="bio" placeholder='enter your bio'/>
          <input type="text" name="adress" id="adress" placeholder='enter your adress'/>
          <button onClick={() => {
            insc(document.getElementById("mail").value, document.getElementById("password").value, document.getElementById("phone_number").value, document.getElementById("firstName").value, document.getElementById("lastName").value, document.getElementById("bio").value, document.getElementById("adress").value)
            changeDisplay("home")
          }}>Register</button>
        </div>
      </div>
    </>
  )
}

function LogIn({ changeDisplay }) {
  return (
    <>
      <div className="logIn">
        <h2>Log in</h2>
        <div className="form">
          <input type="text" name="email adress" id="mail" placeholder='type your email' />
          <input type="text" name="password" id="password" placeholder='type your password' />
          <button onClick={() => {
            getConnexion(document.getElementById("mail").value, document.getElementById("password").value)
            changeDisplay("home")
          }}>Log in</button>
        </div>
      </div>
    </>
  )
}

function Profile({ changeDisplay, profile, setProfil }) {
  const [isConnected, setIsConnected] = useState(false);

  useEffect(() => {
    makeRequest().then((response) => {
      setIsConnected(response.ok);
    });
  });

  useEffect(() => {
    getProfil().then((response) => {
      setProfil(response)
    })
  }, [isConnected])

  const confirm = () => {
    let button = document.getElementById("confirmation")
    button.setAttribute("class", "display")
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
                <button onClick={() => {
                  deconnexion()
                  changeDisplay("home")
                }
                } className="buttonLogOut">
                  Log out
                </button>
              </div>
            </div>
          </div>
        </div>
      </>

    case false:
      return (<LogIn changeDisplay={(e) => changeDisplay(e)}></LogIn>)
  }
}

function Company({ }) {
  return (
    <h1>Company</h1>
  )
}

function LearnMore({ id }) {
  const [details, setDetails] = useState([]);
  useEffect(() => {
    getJobOfferDetails(id).then((data) => {
      setDetails(data)
    })
  }, [])

  function ContractType({ id }) {
    switch (id) {
      case 0:
        return ("CDI")
      case 1:
        return ("CDD")
      case 2:
        return ("internship")
      case 3:
        return ("freelance")
    }
  }

  return (
    <>
      <div className="learnMore">
        <h2>{details.title}</h2>
        <div className="mainContentDetails">
          <ul>
            <li>location : {details.location}</li>
            <li>salary : {details.salary}</li>
            <li>published the : {details.published_at}</li>
            <li>contract type : <ContractType id={details.contract_type}></ContractType> </li>
          </ul>
          <div className="letter">
            <textarea name="" id="motivation" placeholder='write your motivation letter'></textarea>
          </div>
        </div>
        <div className="footerDetails">
          <button className="candidater" onClick={(e) => postCandidature(document.getElementById("motivation").value, id)}>apply</button>
        </div>
      </div>

    </>
  )
}

function Listing({ info, menu, display, changeDisplay, idCard, idDisplay, profil, setProfil }) {
  switch (display) {
    case "home":
      return (<main><Home info={info} menu={menu} changeDisplay={(e) => changeDisplay(e)} idCard={(e) => idCard(e)}></Home></main>)

    case "candidatures":
      return (
        <main>
          <Candidatures changeDisplay={(e) => changeDisplay(e)}></Candidatures>
        </main>
      )

    case "profil":
      return (
        <main>
          <Profile changeDisplay={(e) => changeDisplay(e)} profile={profil} setProfil={(e) => setProfil(e)}></Profile>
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
          <LearnMore id={idDisplay}></LearnMore>
        </main>
      )
  }
}

function App() {
  const [candid, setCandid] = useState([]);
  const [category, setCategory] = useState([]);
  const [display, setDisplay] = useState("home");
  const [idCard, setIdCard] = useState(0);
  const [profile, setProfile] = useState([]);

  if (profile.length > 0) {
    console.log(profile)
  }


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
      <Menu changeDisplay={(e) => changeDisplay(e)} profil={profile} ></Menu>
      <Listing info={candid} menu={category} display={display} changeDisplay={(e) => changeDisplay(e)} idCard={(e) => setIdCard(e)} idDisplay={idCard} profil={profile} setProfil={(e) => setProfile(e)}></Listing>
    </>
  )
}

export default App