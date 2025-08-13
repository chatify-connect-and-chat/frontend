// src/pages/Landing.jsx
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import '../styles/Landing.css';

const Landing = () => {
  const navigate = useNavigate();

  return (
    <>
      <Navbar />
      <div className="landing-container">
        <h1>Welcome to ChatApp</h1>
        <p>Connect instantly with anyone, anywhere. Secure. Fast. Reliable.</p>
        <button className="get-started-btn" onClick={() => navigate('/register')}>
          Get Started
        </button>
      </div>
    </>
  );
};

export default Landing;
