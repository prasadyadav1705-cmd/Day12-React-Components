function Projects() {
  const projects = [
    {
      title: "Portfolio Website",
      desc: "A personal portfolio website using React."
    },
    {
      title: "Vehicle Detection System",
      desc: "AI based vehicle counting and tracking project."
    },
    {
      title: "Restaurant Website",
      desc: "Responsive restaurant website using HTML, CSS and JS."
    }
  ];

  return (
    <section className="section">
      <h2>Projects</h2>

      {projects.map((project, index) => (
        <div className="card" key={index}>
          <h3>{project.title}</h3>
          <p>{project.desc}</p>
        </div>
      ))}
    </section>
  );
}

export default Projects;