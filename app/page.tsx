import Image from "next/image";

export default function Home() {
  return (
    <main className="landing" id="top">
      <header className="site-header">
        <a className="wordmark" href="#top" aria-label="Grafity home">
          <Image
            src="/assets/img/logo.svg"
            alt="Grafity"
            width={220}
            height={50}
            priority
          />
        </a>

        <nav className="site-nav" aria-label="Main navigation">
          <a href="#intro">About Us</a>
          <a href="#intro">Services</a>
          <a href="#intro">Journey</a>
        </nav>

        <a className="pill-button header-button" href="#intro">
          Connect with us
        </a>
      </header>

      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-copy">
          <h1 id="hero-title">
            <span className="hero-line">We Help You To Build Your</span>
            <span className="hero-line">Business Face On</span>
            <span className="hero-line hero-highlight">The Web World.</span>
          </h1>
        </div>

        <a className="scroll-cue" href="#intro" aria-label="Scroll to know more">
          <svg className="scroll-cue__label" viewBox="0 0 140 140" aria-hidden="true">
            <defs>
              <path
                id="scroll-label-path"
                d="M70,70 m-53,0 a53,53 0 1,1 106,0 a53,53 0 1,1 -106,0"
              />
            </defs>
            <text>
              <textPath href="#scroll-label-path">
                SCROLL TO KNOW MORE • SCROLL TO KNOW MORE •
              </textPath>
            </text>
          </svg>
          <span className="scroll-cue__icon">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 4v15m0 0 6-6m-6 6-6-6" />
            </svg>
          </span>
        </a>

        <div className="hero-footer" id="intro">
          <span className="hero-orb" aria-hidden="true" />
          <div className="intro-copy">
            <p>
              We combine creativity, technologies and passion to bring you the
              best results in web design. Our new-fangled approach is directed
              at creating and building deep love for your brand.
            </p>
            <a className="pill-button intro-button" href="#top">
              Connect with us
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
