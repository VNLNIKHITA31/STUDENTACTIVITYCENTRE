import React, { useState } from "react";
import FadeIn from "./FadeIn";

const styles = {
  input: {
    width: "100%",
    padding: "10px",
    margin: "8px 0",
    borderRadius: "10px",
    border: "1px solid #ccc",
  },
  button: {
    background: "#ff6f61",
    color: "white",
    padding: "10px 15px",
    border: "none",
    borderRadius: "12px",
    cursor: "pointer",
    marginTop: "10px",
    transition: "0.3s",
  },
  clickable: {
    color: "blue",
    cursor: "pointer",
  },
};

const Register = ({ setUser, setIsRegister }) => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("student");

  const handleRegister = () => {
    if (!name || !email) {
      alert("⚠️ Enter Username & Email");
      return;
    }

    const gmailRegex = /^[a-zA-Z0-9._%+-]+@gmail\.com$/;
    if (!gmailRegex.test(email)) {
      alert("❌ Invalid Gmail address (must end with @gmail.com)");
      return;
    }

    setUser({ name, email, role });
    alert("✅ Registration successful!");
  };

  return (
    <FadeIn>
      <h2>📝 Register</h2>
      <input
        type="text"
        placeholder="Enter Name"
        value={name}
        style={styles.input}
        onChange={(e) => setName(e.target.value)}
      />
      <input
        type="email"
        placeholder="Enter Email (e.g. yourname@gmail.com)"
        value={email}
        style={styles.input}
        onChange={(e) => setEmail(e.target.value)}
      />
      <select
        value={role}
        style={styles.input}
        onChange={(e) => setRole(e.target.value)}
      >
        <option value="student">Student</option>
        <option value="admin">Admin</option>
      </select>
      <button
        style={styles.button}
        onMouseOver={(e) => (e.target.style.background = "#e65c50")}
        onMouseOut={(e) => (e.target.style.background = "#ff6f61")}
        onClick={handleRegister}
      >
        Register
      </button>
      <p>
        Already have an account?{" "}
        <span style={styles.clickable} onClick={() => setIsRegister(false)}>
          Login
        </span>
      </p>
    </FadeIn>
  );
};

export default Register;
