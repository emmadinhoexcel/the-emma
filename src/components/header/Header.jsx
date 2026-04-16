import { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  const scrollToSection = (id) => {
    document.getElementById(id).scrollIntoView({ behavior: 'smooth' });
    setIsOpen(false);
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark fixed-top">
      <div className="container">
        <a className="navbar-brand fw-bold" href="#">Anyakwo Chukwuweike Oluwatobi</a>
        
        <button 
          className="navbar-toggler" 
          onClick={() => setIsOpen(!isOpen)}
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className={`collapse navbar-collapse ${isOpen ? 'show' : ''}`}>
          <ul className="navbar-nav ms-auto">
            <li className="nav-item"><a className="nav-link" onClick={() => scrollToSection('hero')}>Home</a></li>
            <li className="nav-item"><a className="nav-link" onClick={() => scrollToSection('about')}>About</a></li>
            <li className="nav-item"><a className="nav-link" onClick={() => scrollToSection('projects')}>Projects</a></li>
            <li className="nav-item"><a className="nav-link" onClick={() => scrollToSection('footer')}>Contact</a></li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Header;