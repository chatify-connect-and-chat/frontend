import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/ForgotPassword.css";

const ForgotPassword = () => {
  const [method, setMethod] = useState("email"); // default email
  const [formData, setFormData] = useState({
    contact: "",
    newPassword: ""
  });
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const toggleMethod = () => {
    setMethod(method === "email" ? "mobile" : "email");
    setFormData({ contact: "", newPassword: "" });
    setMessage("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const payload =
        method === "email"
          ? { email: formData.contact, newPassword: formData.newPassword }
          : { mobile: formData.contact, newPassword: formData.newPassword };

      const res = await fetch("http://localhost:8081/auth/users/forgotPassword", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const text = await res.text();
      setMessage(text);

      if (res.ok) {
        setTimeout(() => navigate("/login"), 1500);
      }
    } catch (err) {
      setMessage("Something went wrong. Please try again.");
      console.log(err);
      
    }
  };

  return (
    <div className="forgot-wrapper">
      <div className="forgot-card">
        <h1 className="app-title">Chat App</h1>
        <p className="subtitle">Reset your password</p>

        <form onSubmit={handleSubmit}>
          <input
            type={method === "email" ? "email" : "tel"}
            name="contact"
            value={formData.contact}
            onChange={handleChange}
            placeholder={method === "email" ? "Enter Email" : "Enter Mobile Number"}
            required
          />
          <input
            type="password"
            name="newPassword"
            value={formData.newPassword}
            onChange={handleChange}
            placeholder="Enter New Password"
            required
          />
          <button type="submit" className="reset-btn">Update Password</button>
        </form>

        {message && <p className="message">{message}</p>}

        <p className="toggle-link" onClick={toggleMethod}>
          Try another way? ({method === "email" ? "Use Mobile" : "Use Email"})
        </p>

        <button className="back-btn" onClick={() => navigate("/login")}>
          Back to Login
        </button>
      </div>
    </div>
  );
};

export default ForgotPassword;
