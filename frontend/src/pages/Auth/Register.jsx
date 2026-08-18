import { useState } from "react";

import {
  Link,
  useNavigate,
} from "react-router-dom";

import { registerUser } from "../../services/authService";

function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    registrationNumber: "",
    name: "",
    year: "",
    branch: "",
    section: "",
    phoneNumber: "",
    email: "",
    password: "",
  });

  const handleChange = (event) => {
    setForm({
      ...form,
      [event.target.name]:
        event.target.value,
    });
  };

  const handleSubmit = async (
    event
  ) => {
    event.preventDefault();

    try {
      await registerUser(form);

      alert(
        "Registration successful"
      );

      navigate("/login");
    } catch {
      alert("Registration failed");
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h1>📚 Library Access</h1>

        <h2>Register</h2>

        <form onSubmit={handleSubmit}>
          <input
            name="registrationNumber"
            placeholder="Registration Number"
            value={
              form.registrationNumber
            }
            onChange={handleChange}
          />

          <input
            name="name"
            placeholder="Name"
            value={form.name}
            onChange={handleChange}
          />

          <input
            name="year"
            placeholder="Year"
            value={form.year}
            onChange={handleChange}
          />

          <input
            name="branch"
            placeholder="Branch"
            value={form.branch}
            onChange={handleChange}
          />

          <input
            name="section"
            placeholder="Section"
            value={form.section}
            onChange={handleChange}
          />

          <input
            name="phoneNumber"
            placeholder="Phone Number"
            value={
              form.phoneNumber
            }
            onChange={handleChange}
          />

          <input
            type="email"
            name="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            value={form.password}
            onChange={handleChange}
          />

          <button type="submit">
            Register
          </button>
        </form>

        <p>
          Already have an account?

          <Link to="/login">
            {" "}
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Register;