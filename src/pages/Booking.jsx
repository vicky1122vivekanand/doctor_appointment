import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { useApp } from "../context/AppContext";

function Booking() {

  const { doctors, appointments, setAppointments } = useApp();

  const [name, setName] = useState("");
  const [doctor, setDoctor] = useState("");
  const [date, setDate] = useState("");

  const navigate = useNavigate();

  const availableDoctors = doctors.filter(d => d.available);


  function handleSubmit(e) {

    e.preventDefault();

    const newAppointment = {

      id: Date.now(),
      name,
      doctor,
      date

    };

    setAppointments([...appointments, newAppointment]);

    navigate("/payment");
  }


  return (
    <form onSubmit={handleSubmit} className="form">

      <h2>Book Appointment</h2>

      <input
        placeholder="Patient Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <select
        value={doctor}
        onChange={(e) => setDoctor(e.target.value)}
      >

        <option value="">Select Doctor</option>

        {availableDoctors.map((d) => (

          <option key={d.id} value={d.name}>
            {d.name} ({d.dept})
          </option>

        ))}

      </select>

      <input
        type="date"
        value={date}
        onChange={(e) => setDate(e.target.value)}
      />

      <button>Continue</button>

    </form>
  );
}

export default Booking;

