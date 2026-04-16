const About = () => {
  return (
    <section id="about" className="py-5 bg-light">
      <div className="container">
        <div className="row">
          <div className="col-lg-6">
            <h2 className="display-5 fw-bold mb-4">About Me</h2>
            <p className="lead">
              I'm a learning frontend developer based in Lagos, Nigeria. 
              I love learning to turning ideas into clean, responsive, and user-friendly websites.
            </p>
            <p>
              Through understanding React, Vite, Bootstrap, and modern JavaScript, 
              I create digital experiences that make an impact.
            </p>
          </div>
          <div className="col-lg-6">
            <h4 className="mb-3">Skills I am still LEARNING</h4>
            <div className="d-flex flex-wrap gap-2">
              {['React', 'JavaScript', 'Bootstrap', 'HTML5', 'CSS3', 'Git', 'Vite', 'Responsive Design'].map(skill => (
                <span key={skill} className="badge bg-primary fs-6 p-2">{skill}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;