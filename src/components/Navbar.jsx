import { Link } from "react-router-dom";
import { useApp } from "../context/AppContext";

import "../styles/navbar.css";

function Navbar() {

  const { user, logout } = useApp();

  return (
    <nav className="navbar">

      <h2>Hospital</h2>

      <div>

        <Link to="/">Home</Link>
        <Link to="/doctors">Doctors</Link>

        {user && <Link to="/book">Book</Link>}
        {user && <Link to="/calendar">Calendar</Link>}
        {user && <Link to="/admin">Admin</Link>}

        {!user && <Link to="/login">Login</Link>}

        {user && (
          <button onClick={logout} className="logout-btn">
            Logout
          </button>
        )}

      </div>

    </nav>
  );
}

export default Navbar;


