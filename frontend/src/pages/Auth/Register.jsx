import { useState } from "react";

import {
  Link,
  useNavigate,
} from "react-router-dom";

import { registerUser } from "../../services/authService";

function Register() {
  const [name, setName] =
    useState("");

  const [email, setEmail] =
    useState("");

  const [password, setPassword] =
    useState("");

  const navigate = useNavigate();

  const handleSubmit = async (
    event
  ) => {
    event.preventDefault();

    try {
      await registerUser({
        name,
        email,
        password,
      });

      alert(
        "Registration successful"
      );

      navigate("/");
    } catch {
      alert(
        "Registration failed"
      );
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h1>📚 Library Access</h1>

        <h2>Register</h2>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Name"
            value={name}
            onChange={(event) =>
              setName(
                event.target.value
              )
            }
          />

          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(event) =>
              setEmail(
                event.target.value
              )
            }
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(event) =>
              setPassword(
                event.target.value
              )
            }
          />

          <button type="submit">
            Register
          </button>
        </form>

        <p>
          Already have an account?

          {" "}

          <Link to="/">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Register;