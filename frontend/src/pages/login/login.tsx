import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./login.css";
import LightRays from "../../components/ui/lightrays/LightRays";

const Login = () => {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    fetch("http://localhost:8080/auth/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email, password }),
    })
      .then((res) => res.text())
      .then((data) => {
        console.log("Login response:", data);

        if (data === "SUCCESS") {
          sessionStorage.setItem("loggedIn", "true");
          navigate("/home");
        } else {
          alert("Invalid Email or Password");
        }
      })
      .catch((err) => console.error(err));
  };

  return (
    <div className="login-page">
      <div className="background">
        <LightRays
          raysOrigin="top-center"
          raysColor="#ffffff"
          raysSpeed={0.4}
          lightSpread={0.8}
          rayLength={2.5}
          pulsating={false}
          fadeDistance={1}
          saturation={1}
          followMouse
          mouseInfluence={0.4}
          noiseAmount={0}
          distortion={0}
        />
      </div>

      <div className="login-container">
        <h2>Daily Plan Scheduler</h2>

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button onClick={handleLogin}>Login</button>
      </div>
    </div>
  );
};

export default Login;
