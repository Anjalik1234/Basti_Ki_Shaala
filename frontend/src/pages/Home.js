import { Link } from 'react-router-dom';
import '../styles/Home.css';

function Home() {
  return (
    <div className="home-container">
      <div className="hero">
        <h1>Welcome to Basti Ki Shaala</h1>
        <p>Join us in making a difference through education and community service</p>
        <div className="cta-buttons">
          <Link to="/register" className="btn btn-primary">
            Join Us
          </Link>
          <Link to="/admin" className="btn btn-secondary">
            Admin Dashboard
          </Link>
        </div>
      </div>
      
      <div className="features">
        <div className="feature-card">
          <div className="icon">🎓</div>
          <h3>Internship Program</h3>
          <p>Gain valuable experience while contributing to a meaningful cause.</p>
        </div>
        <div className="feature-card">
          <div className="icon">🤝</div>
          <h3>Volunteer</h3>
          <p>Make an impact by volunteering your time and skills.</p>
        </div>
        <div className="feature-card">
          <div className="icon">🌱</div>
          <h3>Community Growth</h3>
          <p>Be part of a growing community dedicated to education.</p>
        </div>
      </div>
    </div>
  );
}

export default Home;