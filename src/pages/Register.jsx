import '../styles/Register.css';
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Register = () => {
  const navigate = useNavigate();
  const [registrationMethod, setRegistrationMethod] = useState('email');
  const [formData, setFormData] = useState({
    contact: '',
    password: '',
    fullName: '',
    username: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = {
      fullName: formData.fullName,
      username: formData.username,
      password: formData.password,
      email: registrationMethod === 'email' ? formData.contact : null,
      mobile: registrationMethod === 'phone' ? formData.contact : null
    };

    try {
      const res = await fetch("http://localhost:8081/auth/users/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });

      if (res.ok) {
        alert("Registered Successfully!");
        navigate("/login");
      } else {
        const error = await res.text();
        alert(`Registration failed: ${error}`);
      }
    } catch (err) {
      console.log(err);
      alert("Error connecting to server");
    }
  };

  return (
    <div className="register-wrapper">
      <div className="reg-card">
        <div className="register-card">
          <h1 className="app-title">Chat App</h1>
          <p className="subtitle">Sign up to chat with people across the world</p>

          <button
            type="button"
            className="phone-btn"
            onClick={() =>
              setRegistrationMethod((prev) => (prev === 'email' ? 'phone' : 'email'))
            }
          >
            Register with {registrationMethod === 'email' ? 'Mobile Number' : 'Email'}
          </button>

          <div className="divider">
            <span></span>
            <p>OR</p>
            <span></span>
          </div>

          <form onSubmit={handleSubmit}>
            <input
              type={registrationMethod === 'email' ? 'email' : 'tel'}
              name="contact"
              value={formData.contact}
              onChange={handleChange}
              placeholder={registrationMethod === 'email' ? 'Email address' : 'Mobile number'}
              required
            />
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Password"
              required
            />
            <input
              type="text"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              placeholder="Full Name"
              required
            />
            <input
              type="text"
              name="username"
              value={formData.username}
              onChange={handleChange}
              placeholder="Username"
              required
            />
            <button type="submit" className="signup-btn">Sign Up</button>
          </form>
        </div>

        <div className="login-box">
          Already have an account? <Link to="/login">Log In</Link>
        </div>
      </div>
    </div>
  );
};

export default Register;
