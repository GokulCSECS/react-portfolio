function Skills() {

  const skills = [
    "HTML",
    "CSS",
    "JavaScript",
    "React",
    "Git",
    "GitHub"
  ];

  return (
    <section id="skills">
      <div className="container">
        <h2>Skills</h2>

        <div className="skills-grid">

          {skills.map((skill, index) => (
            <div className="card" key={index}>
              <h3>{skill}</h3>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
}

export default Skills;