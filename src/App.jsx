import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Home from "./pages/Home";
import Doctors from "./pages/Doctors";
import Booking from "./pages/Booking";
import Calendar from "./pages/Calendar";
import Payment from "./pages/Payment";
import Admin from "./pages/Admin";
import Login from "./pages/Login";

import Navbar from "./components/Navbar";

import { useApp } from "./context/AppContext";


function PrivateRoute({ children }) {

  const { user } = useApp();

  return user ? children : <Navigate to="/login" />;
}


function App() {

  return (
    <BrowserRouter>

      <Navbar />

      <Routes>

        <Route path="/" element={<Home />} />
        <Route path="/doctors" element={<Doctors />} />

        <Route
          path="/book"
          element={
            <PrivateRoute>
              <Booking />
            </PrivateRoute>
          }
        />

        <Route
          path="/calendar"
          element={
            <PrivateRoute>
              <Calendar />
            </PrivateRoute>
          }
        />

        <Route
          path="/admin"
          element={
            <PrivateRoute>
              <Admin />
            </PrivateRoute>
          }
        />

        <Route path="/payment" element={<Payment />} />
        <Route path="/login" element={<Login />} />

      </Routes>

    </BrowserRouter>
  );
}

export default App;

