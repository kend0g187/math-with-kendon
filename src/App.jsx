
import './App.css'


const subjects = [
  {
    number: '01',
    title: 'Algebra',
    description: 'Build a strong foundation in equations, expressions, functions, and problem-solving.',
    topics: 'Pre-Algebra · Algebra I · Algebra II',
  },
  {
    number: '02',
    title: 'Geometry',
    description: 'Understand geometric relationships, shapes, proofs, and coordinate geometry.',
    topics: 'Euclidean Geometry · Coordinate Geometry · Proofs',
  },
  {
    number: '03',
    title: 'Trigonometry',
    description: 'Master trigonometric functions, identities, equations, and their applications.',
    topics: 'Triangles · Functions · Identities · Applications',
  },
  {
    number: '04',
    title: 'Precalculus',
    description: 'Develop the mathematical skills and confidence needed for advanced calculus.',
    topics: 'Functions · Polynomials · Vectors · Trigonometry',
  },
  {
    number: '05',
    title: 'Calculus',
    description: 'Build a deeper understanding of limits, derivatives, and integrals.',
    topics: 'AP Calculus AB · AP Calculus BC',
  },
  {
    number: '06',
    title: 'Test Preparation',
    description: 'Prepare strategically for mathematics exams with targeted instruction and practice.',
    topics: 'SAT Math · ACT Math · Exam Preparation',
  },
]


function App() {
  return (
    <div className="site-wrapper">
      <header className="header">
        <a className="logo" href="#home">
          Kendon
          <small>MATHEMATICS TUTORING</small>
        </a>

        <nav className="navigation">
          <a href="#subjects">Subjects</a>
          <a href="#about">About</a>
          <a href="#how-it-works">How It Works</a>
          <a href="#pricing">Pricing</a>
        </nav>

        <a className="nav-cta" href="#contact">Get in Touch <span>↗</span></a>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-content">
            <div className="eyebrow">
              <span className="eyebrow-dot" />
              PERSONALIZED ONLINE MATH TUTORING
            </div>

            <h1>
              Understand the math.
              <br />
              <span>Build the confidence.</span>
            </h1>

            <p className="hero-description">
              From algebra to multivariable calculus, get one-on-one
              mathematics instruction that makes challenging concepts
              easier to understand.
            </p>

            <div className="hero-actions">
              <a className="button button-primary" href="#contact">
                Let's Talk About Your Goals <span>→</span>
              </a>
              <a className="text-link" href="#subjects">
                Explore subjects <span>↓</span>
              </a>
            </div>

            <div className="hero-proof">
              <div className="proof-item">
                <strong>1:1</strong>
                <span>Personalized instruction</span>
              </div>
              <div className="proof-divider" />
              <div className="proof-item">
                <strong>Online</strong>
                <span>Learn from anywhere</span>
              </div>
              <div className="proof-divider" />
              <div className="proof-item">
                <strong>All levels</strong>
                <span>Algebra through advanced calculus</span>
              </div>
            </div>
          </div>

          <div className="hero-visual" aria-label="Mathematical illustration">
            <div className="visual-orbit orbit-one" />
            <div className="visual-orbit orbit-two" />
            <div className="math-card">
              <div className="math-card-label">A DIFFERENT WAY TO LEARN</div>
              <div className="equation equation-one">f(x) = x² + 3x + 2</div>
              <div className="equation-rule" />
              <div className="equation equation-two">∫ x² dx = x³/3 + C</div>
              <div className="equation-rule" />
              <div className="equation equation-three">∇f(x, y, z)</div>
              <div className="math-card-footer">
                <span className="footer-dot" />
                One concept at a time.
              </div>
            </div>
            <div className="floating-note note-top">Understand <span>why</span></div>
            <div className="floating-note note-bottom">Progress at your pace.</div>
            <div className="visual-decoration">∑</div>
          </div>
        </section>

        <section className="intro-strip">
          <p>GOOD MATHEMATICS TUTORING ISN'T ABOUT MEMORIZING MORE FORMULAS.</p>
          <p>It's about understanding how things work.</p>
        </section>

        <section className="section subjects-section" id="subjects">
          <div className="section-heading">
            <div>
              <div className="eyebrow">WHAT WE CAN WORK ON</div>
              <h2>Mathematics, <span>made manageable.</span></h2>
            </div>
            <p>
              Whether you're building foundational skills or working through
              advanced university mathematics, lessons are tailored to your needs.
            </p>
          </div>

          <div className="subject-grid">
            {subjects.map((subject) => (
              <article className="subject-card" key={subject.number}>
                <span className="subject-number">{subject.number}</span>
                <h3>{subject.title}</h3>
                <p>{subject.description}</p>
                <div className="subject-topics">{subject.topics}</div>
              </article>
            ))}
          </div>
        </section>

        <section className="about-section" id="about">
          <div className="about-mark">
            <span className="about-symbol">π</span>
            <span className="about-caption">MATHEMATICS IS A SKILL YOU CAN BUILD.</span>
          </div>

          <div className="about-content">
            <div className="eyebrow">A LITTLE ABOUT ME</div>
            <h2>Math can be challenging. <span>Learning it shouldn't feel impossible.</span></h2>
            <p>
              I'm Kendon, a mathematics educator who believes that every
              student can develop a deeper understanding of mathematics
              with the right explanations, patience, and practice.
            </p>
            <p>
              With a Master's degree in Mathematics Education, six years
              of classroom teaching experience, and three years of online
              tutoring experience, I bring both subject knowledge and
              teaching experience to every lesson.
            </p>
            <a className="text-link dark-link" href="#contact">
              Let's work together <span>→</span>
            </a>
          </div>
        </section>

        <section className="section process-section" id="how-it-works">
          <div className="section-heading centered-heading">
            <div className="eyebrow">SIMPLE AND PERSONAL</div>
            <h2>How online tutoring <span>works.</span></h2>
            <p>Focused, individual instruction built around what you need to learn.</p>
          </div>

          <div className="process-grid">
            <article className="process-card">
              <span className="process-number">01</span>
              <h3>Tell me your goals</h3>
              <p>We'll discuss what you're studying, where you're getting stuck, and what you'd like to achieve.</p>
            </article>
            <article className="process-card">
              <span className="process-number">02</span>
              <h3>Learn one-on-one</h3>
              <p>Work through concepts and problems together in personalized online lessons.</p>
            </article>
            <article className="process-card">
              <span className="process-number">03</span>
              <h3>Build understanding</h3>
              <p>Develop the skills and confidence to approach problems independently.</p>
            </article>
          </div>
        </section>

        <section className="pricing-section" id="pricing">
          <div className="pricing-content">
            <div className="eyebrow">STRAIGHTFORWARD PRICING</div>
            <h2>Quality instruction.<br /><span>No surprises.</span></h2>
            <p>Personalized, one-on-one online mathematics tutoring.</p>
            <div className="price">
              <span className="currency">€</span>40<span className="per-hour">/ hour</span>
            </div>
            <ul>
              <li>✓ Individualized one-on-one lessons</li>
              <li>✓ Lessons tailored to your goals</li>
              <li>✓ Online instruction from anywhere</li>
            </ul>
            <a className="button button-light" href="#contact">
              Get in Touch <span>→</span>
            </a>
          </div>
          <div className="pricing-decoration">∫</div>
        </section>

        <section className="contact-section" id="contact">
          <div className="eyebrow">YOUR NEXT STEP</div>
          <h2>Let's make mathematics <span>make sense.</span></h2>
          <p>
            Tell me a little about what you're studying and what kind of
            help you're looking for. We can start with a short, no-obligation
            conversation about your goals.
          </p>
          <a className="button button-primary" href="mailto:kendon@mathwithkendon.com">
            Get in Touch <span>↗</span>
          </a>
          <div className="contact-note">Online tutoring · Students worldwide</div>
        </section>
      </main>

      <footer className="footer">
        <a className="logo footer-logo" href="#home">
          Kendon<span>.</span>
          <small>MATHEMATICS TUTORING</small>
        </a>
        <p>Making challenging mathematics understandable.</p>
        <span className="copyright">© {new Date().getFullYear()} Kendon. All rights reserved.</span>
      </footer>
    </div>
  )
}

export default App
