import AnimatedNumber from "../../../../../components/AnimatedNumber/AnimatedNumber";

function About() {
    const animatedNumbersData = [
        {
            'title': 'Projets complétés',
            'count': 30,
        },
        {
            'title': 'Technologies maitrisés',
            'count': 10,
        },
        {
            'title': "Années d'expérience",
            'count': 3,
        },
    ];
    const maxCount = Math.max(...animatedNumbersData.map(element => element.count));

    return (
        <section className="flex flex-col flex-1 px-3 sm:px-10 text-light-text">
            <h2 className="title text-4xl underline">Qui suis-je ?</h2>
            <p className="body mt-4">
                Comme je l'ai déjà dit plus haut, mon nom est <span className="font-bold">Chris</span>.<br/>
                J'ai 23 ans et j'étudie à Epitech Paris.<br/>
                Je suis passionné d'informatique depuis pratiquement toujours. <br/>
                J'aime bidouiller et trouver des solutions à des problèmes à l'aide d'un ordinateur.
                &nbsp;Avec moi, c'est :
            </p>
            <div className="flex flex-col sm:flex-row mt-4 gap-5 psm:gap-20">
                {
                    animatedNumbersData.map(element => {
                        return (
                            <AnimatedNumber title={element.title} count={element.count} maxCount={maxCount}></AnimatedNumber>
                        )
                    })
                }
            </div>
            <a className="title cta-button max-w-xs p-2 mt-10 animate-appear flex flex-row items-center" href="#projects">
                <span className="rounded-full p-3 flex-1 text-center">
                    Mes projets !
                </span>
                <span className="rounded-full bg-light-text p-3">
                    <i className="text-primary animate-bounce fa-solid fa-computer"/>
                </span>
            </a>
        </section>
    );
}

export default About;