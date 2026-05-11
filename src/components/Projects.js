function Projects() {

  const projects = [
    {
      title: "Student Result Portal",
      description: "Result management system using web technologies."
    },
    {
      title: "Zero Trust Authentication",
      description: "Secure authentication system using DIDs."
    }
  ];

  return (
    <section id="projects">
      <div className="container">

        <h2>Projects</h2>

        <div className="project-grid">

          {projects.map((project, index) => (
            <div className="card" key={index}>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Projects;