/**
 * The about page.
 * @module about
 */
export function About() {
    return <><div className="page">
        <div className="about">
            <div className="card-frame">
            <h1 className="section">About SynthU</h1>
            </div>
            <div className="about-cards">
            <div className="card-frame">
            <div className="section">
            <h2>The Dev</h2>
            <p>SynthU is developed and maintained by me, Matt.
                I grew up playing classical flute, then eventually got into jazz in college. 
                During the pandemic, I looked for ways to continue learning about music. That is when I found synthesis. 
                I had to cobble together Youtube videos, old articles, and many other sources to try to teach myself these topics. 
                Ever since then, I have been completely enamored with synthesis and sound design as a whole. I love to see how twisted and mangled one can make a simple waveform. 
                Recently, I started a Master of Arts in Software Engineering. SynthU is my capstone project; it was a no-brainer to combine my newfound technical knowledge with my lifelong passion of music. 
                My goal is that SynthU can be for others what I needed as a beginner: an interactive tool to cut through the noise and help students build a strong "sound"-ation in synthesis.
            </p>
            </div>
            </div>
            <div className="card-frame">
            <div className="section">
            <h2>SynthU Mission Statement</h2>
            <p>
                SynthU's mission is twofold.</p>
            <ol>
                <li>To be a free educational tool to help beginners learn the basics of synthesis.
                    With all the knobs, buttons, and screens, it can be quite daunting to try to foray into the field.
                    Hopefully these chapters and lessons will lessen the barrier of entry into learning about this fun topic. </li>
                <li>To provide a free online synthesizer that anyone can play around with: SynthDude.
                    While SynthDude is by no means the most advanced synthesizer, hopefully it will provide entertainment for at least one user. </li>
            </ol>
            <p>P.S. Selfishly, I just wanted to design a synthesizer to learn how to do it.
                (Turns out, coding a synth is a lot like designing a modular setup.
                It is all in the wiring of the pieces.)
            </p>
            </div>
            </div>
            <div className="card-frame">
            <div className="section">
            <h2>Future Plans</h2>
            <p>While this is currently a capstone project with a limited time frame and thus a limited scope, I would like to continue working on SynthU.  Here are the plans for the future:</p>
            <ul>
                <li>Add More Chapters, Lessons, and Quizzes to encompass all synthesizer aspects</li>
                <li>Customize the Dashboard to make it look more personal</li>
                <li>More that I cannot think of right now.</li>
            </ul>
            </div>
            </div>
            <div className="card-frame">
            <div className="section">
            <h2>Contact Me:</h2>
            <p>If you have any questions, comments, concerns, feature wants, etc, feel free to reach out at <a href=
           "mailto:mmckay@bellarmine.edu">mmckay@bellarmine.edu</a>.
                I will respond as best I can.
                Thank you for attending SynthU!
            </p>
            </div>
            </div>
            </div>
        </div>
    </div>
    </>
}