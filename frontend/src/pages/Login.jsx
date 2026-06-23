import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const handleLogin = () => {
    navigate("/dashboard");
  };

  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      <h1>CRM Login</h1>

      <div>
        <input
          type="email"
          placeholder="Email"
          style={{ padding: "10px", width: "250px" }}
        />
      </div>

      <br />

      <div>
        <input
          type="password"
          placeholder="Password"
          style={{ padding: "10px", width: "250px" }}
        />
      </div>

      <br />

      <button
        onClick={handleLogin}
        style={{ padding: "10px 20px" }}
      >
        Login
      </button>
    </div>
  );
}

export default Login;