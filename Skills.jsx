function Skills() {
  const skills = [
    "HTML",
    "CSS",
    "JavaScript",
    "React",
    "Python",
    "Flutter"
  ];

  return (
    <section className="section">
      <h2>Skills</h2>

      <div className="skills">
        {skills.map((skill, index) => (
          <span className="skill" key={index}>
            {skill}
          </span>
        ))}
      </div>
    </section>
  );
}

export default Skills;