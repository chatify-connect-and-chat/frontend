import { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { FiEye, FiEyeOff } from 'react-icons/fi';
import '../styles/Login.css';

const Login = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    contact: '',
    password: '',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState(''); // <-- NEW state for error message

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');

    try {
      const res = await fetch("http://localhost:8081/auth/users/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userName: formData.contact,
          password: formData.password
        }),
      });

      if (res.ok) {
        const data = await res.json(); // <-- now parsing JSON
        console.log("✅ Logged in:", data);

        // Save in localStorage
        localStorage.setItem("isLoggedIn", "true");
        localStorage.setItem("userId", data.userId);
        localStorage.setItem("username", data.username);

        // Redirect to username-based route
        navigate(`/${data.username}/chatPage`);
      } else {
        const text = await res.text();
        setError(text || "Invalid credentials");
      }
    } catch (err) {
      console.error(err);
      setError("Something went wrong. Please try again.");
    }
  };


  return (
    <div className="login-wrapper">
      <div className="login">
        <div className="login-card">
          <h1 className="app-title">Chat App</h1>
          <p className="subtitle">Welcome back! Log in to continue.</p>

          {error && <p className="error-message">{error}</p>} {/* NEW error display */}
          
          <form onSubmit={handleLogin}>
            <input
              type="text"
              name="contact"
              value={formData.contact}
              onChange={handleChange}
              placeholder="Username or Email"
              required
            />

            <div className="password-field">
              <input
                type={showPassword ? 'text' : 'password'}
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Password"
                required
              />
              <span className="eye-icon" onClick={() => setShowPassword(!showPassword)}>
                {showPassword ? <FiEyeOff /> : <FiEye />}
              </span>
            </div>
            <button type="submit" className="login-btn">Log In</button>
          </form>
          <div className="fgt-pwd">
            <Link to="/forgotPassword">Forgot password?</Link>
          </div>
        </div>
        <div className="signup-link">
          New to Chat App? <Link to="/register">Sign Up</Link>
        </div>
      </div>
    </div>
  );
};

export default Login;

// #040D12
// #183D3D
// #5C8374
// #93B1A6