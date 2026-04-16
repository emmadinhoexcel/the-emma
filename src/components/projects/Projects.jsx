const Projects = () => {
  const projects = [
    {
      title: "Project One",
      description: "A modern e-commerce website built with React and Bootstrap.",
      tech: "React, Bootstrap, Vite",
      link: "#"
    },
    {
      title: "Project Two",
      description: "Personal finance tracker with beautiful UI and data visualization.",
      tech: "React, Chart.js, Bootstrap",
      link: "#"
    },
    {
      title: "Project Three",
      description: "Real-time weather dashboard with location-based search.",
      tech: "React, API Integration, Bootstrap",
      link: "#"
    }
  ];

  return (
    <section id="projects" className="py-5">
      <div className="container">
        <h2 className="display-5 fw-bold text-center mb-5">My Projects</h2>
        <div className="row g-4">
          {projects.map((project, index) => (
            <div key={index} className="col-md-6 col-lg-4">
              <div className="card h-100 shadow-sm border-0">
                <div className="card-body d-flex flex-column">
                  <h5 className="card-title">{project.title}</h5>
                  <p className="card-text flex-grow-1">{project.description}</p>
                  <p className="text-muted small mb-3"><strong>Tech:</strong> {project.tech}</p>
                  <a href={project.link} className="btn btn-outline-primary mt-auto">View Project →</a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;