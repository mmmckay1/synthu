/**
 * The home page.
 * @module welcome
 */
export function Welcome() {
    return <><div className="page">
        <div className="about">
            <div className="card-frame">
                <h1 className="section welcome-title">Welcome to <span className="glitch">SynthU</span>!</h1>
            </div>

                    <div className="section welcome-text">
                        <p>Congratulations on your admittance to <strong>SynthU</strong>! I am so glad that you have decided to enroll with us.
                            <br/>
                            <br/> 
                            First things first, let me show you around. Under the <em>SynthDude</em> tab you can find the synthesizer of 
                            the same name! Feel free to visit that as often as you want, and mess around with the sound to your heart's content. 
                            If you are a beginner in the world of synthesis, or a vet who is simply brushing up on your knowledge, head on over to the <em>Learn</em> tab. There you will learn the basic concepts of synthesis, while also sharpening musicians' most important sense: hearing.
                            If you want to learn more about SynthU and the faculty, or have a question, check out the <em>About</em> page. Finally, 
                            if you want to check your grades, you can find them on the <em>Profile</em> page.
                            <br/>
                            <br/>
                            Most importantly, <strong>have fun</strong> and <strong>make music</strong>! I hope that SynthU is all that you could ever want and more, and that you enjoy your time with us.
                            <br/>
                            <br/>
                            - Matt M., <em>President</em>
                        </p>
                    </div>

        </div>
    </div>
    </>
}