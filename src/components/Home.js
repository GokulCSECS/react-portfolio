function Home() {
  return (
    <section id="home" className="home">
      <div className="container">
        <h1>Hi, I'm Gokul N</h1>

        <h2>React Developer</h2>

        <p>
          I build responsive and secure web applications.
        </p>

        <a href="/resume.pdf" className="btn" download>
          Download Resume
        </a>
      </div>
    </section>
  );
}

export default Home;