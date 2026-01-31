import { useState } from "react";
import { useApp } from "../context/AppContext";

function Admin() {

  const { doctors, appointments, addDoctor, deleteDoctor } = useApp();

  const [name, setName] = useState("");
  const [dept, setDept] = useState("");


  // Add Doctor
  function handleAdd(e) {

    e.preventDefault();

    if (!name || !dept) return;

    addDoctor({
      name,
      dept,
      available: true
    });

    setName("");
    setDept("");
  }


  return (
    <div className="container">

      <h2>Admin Dashboard</h2>

      {/* Stats */}

      <div className="card">
        <h3>Total Doctors</h3>
        <p>{doctors.length}</p>
      </div>

      <div className="card">
        <h3>Total Appointments</h3>
        <p>{appointments.length}</p>
      </div>


      {/* Add Doctor Form */}

      <h3>Add Doctor</h3>

      <form onSubmit={handleAdd} className="form">

        <input
          placeholder="Doctor Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          placeholder="Department"
          value={dept}
          onChange={(e) => setDept(e.target.value)}
        />

        <button>Add</button>

      </form>


      {/* Doctor List */}

      <h3>Doctor List</h3>

      {doctors.map((d) => (

        <div key={d.id} className="card">

          <p>
            {d.name} - {d.dept}
          </p>

          <button onClick={() => deleteDoctor(d.id)}>
            Delete
          </button>

        </div>

      ))}


      {/* Appointment List */}

      <h3>Appointments</h3>

      {appointments.map((a) => (

        <div key={a.id} className="card">

          <p>Name: {a.name}</p>
          <p>Doctor: {a.doctor}</p>
          <p>Date: {a.date}</p>

        </div>

      ))}

    </div>
  );
}

export default Admin;
