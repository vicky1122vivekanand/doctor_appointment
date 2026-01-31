import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { useApp } from "../context/AppContext";

function Login() {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const { setUser } = useApp();
  const navigate = useNavigate();


  function handleLogin(e) {

    e.preventDefault();

    if (email === "admin@gmail.com" && password === "1234") {

      setUser({ email });

      navigate("/");

    } else {

      alert("Invalid Login");

    }
  }


  return (
    <form onSubmit={handleLogin} className="form">

      <h2>Login</h2>

      <input
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Email"
      />

      <input
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        placeholder="Password"
      />

      <button>Login</button>

    </form>
  );
}

export default Login;
