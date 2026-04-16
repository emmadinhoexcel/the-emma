const Hero = () => {
  return (
    <section id="hero" className="bg-dark text-white min-vh-100 d-flex align-items-center">
      <div className="container">
        <div className="row justify-content-center text-center">
          <div className="col-lg-8">
            <h1 className="display-3 fw-bold mb-3">Hi, I'm <span className="text-primary">Anyakwo Chukwuweike Oluwatobi</span></h1>
            <h2 className="display-6 mb-4">Frontend Developer and React Learner</h2>
            <p className="lead mb-5">Building beautiful and functional web experiences with React and Bootstrap.</p>
            
            <a href="#projects" className="btn btn-primary btn-lg me-3">View My Work Below</a>
            <a href="#about" className="btn btn-outline-light btn-lg">Learn More About Me</a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;