import {
  useContext,
  useState,
} from "react";

import {
  Link,
  useNavigate,
} from "react-router-dom";

import { AuthContext } from "../../context/AuthContext";

import { loginUser } from "../../services/authService";

function Login() {
  const navigate =
    useNavigate();

  const { login } =
    useContext(AuthContext);

  const [
    registrationNumber,
    setRegistrationNumber,
  ] = useState("");

  const [password, setPassword] =
    useState("");

  const handleSubmit = async (
    event
  ) => {
    event.preventDefault();

    try {
      const response =
        await loginUser({
          registrationNumber,
          password,
        });

      login(
        response.user,
        response.token
      );

      navigate("/dashboard");
    } catch {
      alert("Login failed");
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h1>📚 Library Access</h1>

        <h2>Login</h2>

        <form onSubmit={handleSubmit}>
          <input
            placeholder="Registration Number"
            value={
              registrationNumber
            }
            onChange={(event) =>
              setRegistrationNumber(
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
            Login
          </button>
        </form>

        <p>
          New user?

          <Link to="/register">
            {" "}
            Register
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Login;