import Plasma from './components/Plasma';

function App() {
  return (
    <main className="app-shell">
      <div className="background-layer">
        <Plasma
          color="#ceb8ff"
          speed={0.55}
          direction="forward"
          scale={1.05}
          opacity={0.88}
          mouseInteractive={true}
        />
      </div>

      <div className="background-vignette" />
      <div className="background-glow background-glow-top" />
      <div className="background-glow background-glow-center" />

      <div className="page-content">
        <header className="glass-nav">
          <a className="brand" href="#home" aria-label="홈으로 이동">
            <span className="brand-mark" aria-hidden="true">
              <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M24 9c4.5 0 8 6.7 8 15s-3.5 15-8 15-8-6.7-8-15 3.5-15 8-15Z"
                  stroke="currentColor"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                />
                <path
                  d="M11 17c3.9-2.2 10.3.9 14.4 6.9s4.2 12.8.3 15c-3.9 2.2-10.3-.9-14.4-6.9S7.1 19.2 11 17Z"
                  stroke="currentColor"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                />
                <path
                  d="M37 17c3.9 2.2 3.8 9-.3 15s-10.5 9.1-14.4 6.9c-3.9-2.2-3.8-9 .3-15S33.1 14.8 37 17Z"
                  stroke="currentColor"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                />
                <circle cx="24" cy="24" r="3.6" fill="currentColor" />
              </svg>
            </span>
            <span className="brand-text">Harim Portfolio</span>
          </a>

          <nav className="nav-links" aria-label="주요 메뉴">
            <a href="#home">Home</a>
            <a href="#projects">Projects</a>
            <a href="#contact">Contact</a>
          </nav>
        </header>

        <section id="home" className="hero">
          <div className="hero-badge">Frontend Portfolio</div>
          <h1>
            Minimal plasma waves
            <br />
            for a calm first impression
          </h1>
          <p className="hero-copy">
            Building polished interfaces, motion-rich experiences, and portfolio work
            shaped around clean interaction.
          </p>
          <div className="hero-actions">
            <a className="button-primary" href="#projects">
              View Work
            </a>
            <a className="button-secondary" href="#contact">
              Learn More
            </a>
          </div>
        </section>
      </div>
    </main>
  );
}

export default App;
