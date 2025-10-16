import photo from 'assets/photo.png'

function IndexHero() {
    return (
      <div className="flex flex-row m-10 sm:my-0 min-h-[60vh] xl:h-[70vh]">
          <div className="flex-1 flex flex-col justify-center">
              <div className="animate-slidein">
                  <p className="title text-2xl text-light-text mb-10">
                      Yop les gens !
                  </p>
                  <p className="header text-4xl lg:text-5xl xl:text-6xl text-light-text mb-8">
                      Moi, c'est <span className="text-accent underline italic">Chris.</span><br/>
                      Développeur Fullstack.
                  </p>
                  <p className="body text-xl text-light-text mb-10">
                      Je vous fais la visite ? 😉
                  </p>
              </div>

              <a className="title cta-button max-w-xs p-2 animate-appear flex flex-row items-center" href="#about">
                  <span className="rounded-full p-3 flex-1 text-center">
                      Allez venez !
                  </span>
                  <span className="rounded-full bg-light-text">
                      <i className="p-4 text-primary animate-bounce fa-solid fa-arrow-down"/>
                  </span>
              </a>
              <div className="flex flex-row flex-wrap items-center mt-5 gap-4">
                  <a
                      className="bg-light-text p-3 rounded-full text-primary hover:bg-red-700 hover:text-white transition duration-200 ease-in-out"
                      href="https://www.youtube.com/@dazu-zara"
                      target="_blank"
                  >
                      <i className="fa-brands fa-youtube fa-lg"/>
                  </a>
                  <a
                      className="bg-light-text p-3 rounded-full text-primary hover:bg-blue-500 hover:text-white transition duration-200 ease-in-out"
                      href="https://www.linkedin.com/in/chris-emerson-kouassi/"
                      target="_blank"
                  >
                      <i className="fa-brands fa-linkedin fa-lg"/>
                  </a>
                  <a
                      className="bg-light-text p-3 rounded-full text-primary hover:bg-black hover:text-white transition duration-200 ease-in-out"
                      href="https://github.com/Crisxzu"
                      target="_blank"
                  >
                      <i className="fa-brands fa-github fa-lg"/>
                  </a>
              </div>
          </div>
          <div className="hidden min-[950px]:block relative flex-1">
              <div className="absolute z-0 w-full h-full">
                  <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" className="h-full w-full">
                      <path fill="#3ABEFF"
                            d="M57,-33.4C64.5,-20,54.7,2.9,42.3,24.4C29.9,45.8,14.9,65.8,-2.4,67.2C-19.7,68.5,-39.5,51.4,-51.8,30C-64.1,8.6,-69,-17,-59.1,-31.8C-49.2,-46.7,-24.6,-50.7,0.1,-50.7C24.8,-50.8,49.6,-46.8,57,-33.4Z"
                            transform="translate(100 100)"/>
                  </svg>
              </div>
              <div className="relative z-1 w-full h-full">
                  <img src={photo} className="absolute h-full right-0 left-0 mx-auto -top-10 animate-appear"
                       alt="App logo"/>
              </div>
          </div>
      </div>
    );
}

export default IndexHero;