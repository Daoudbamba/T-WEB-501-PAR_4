import html from 'assets/html.png'
import css from 'assets/css.png'
import js from 'assets/javascript.png'
import django from 'assets/django.png'
import flutter from 'assets/flutter.png'
import c from 'assets/C.png'
import cplusplus from 'assets/C++.png'
import python from 'assets/python.png'

function Services(){
    return (
        <section id="services" className="flex flex-col flex-1 px-3 sm:px-10 text-light-text">
            <h2 className="title text-4xl underline">Services</h2>
            <div className="flex-1 flex flex-col justify-center">
                <ul className="flex flex-col bg-secondary rounded-xl border-2 border-light-text mt-4">
                    <li className="flex flex-row p-4 border-b-2 border-light-text items-center">
                        <p className="body-highlight w-15 sm:w-25">Web</p>
                        <div className="hidden min-[375px]:flex flex-row gap-2 sm:gap-4 items-center">
                            <img src={html} alt="HTML logo" className="size-8 sm:size-10"/>
                            <img src={css} alt="CSS logo" className="size-8 sm:size-10"/>
                            <img src={js} alt="JS logo" className="size-8 sm:size-10"/>
                            <img src={django} alt="Django logo" className="w-15"/>
                        </div>
                    </li>
                    <li className="flex flex-row p-4 border-b-2 border-light-text items-center">
                        <p className="body-highlight w-20 sm:w-25">Mobile</p>
                        <div className="hidden min-[375px]:flex flex-row gap-2 sm:gap-4">
                            <img src={flutter} alt="Flutter logo" className="w-30"/>
                        </div>
                    </li>
                    <li className="flex flex-row p-4 items-center">
                        <p className="body-highlight w-20 sm:w-25">Desktop</p>
                        <div className="hidden min-[375px]:flex flex-row gap-2 sm:gap-4">
                            <img src={c} alt="C logo" className="size-8 sm:size-10"/>
                            <img src={cplusplus} alt="C++ logo" className="size-8 sm:size-10"/>
                            <img src={python} alt="Python logo" className="size-8 sm:size-10"/>
                        </div>
                    </li>
                </ul>
            </div>
        </section>
    )
}

export default Services;