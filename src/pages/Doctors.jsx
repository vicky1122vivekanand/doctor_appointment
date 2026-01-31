import { useApp } from "../context/AppContext";

function Doctors() {

  const { doctors } = useApp();

  return (
    <div className="container">

      <h2>Doctors</h2>

      {doctors.map((d) => (

        <div key={d.id} className="card">

          <h3>{d.name}</h3>
          <p>{d.dept}</p>
          <p>Status: {d.available ? "Available" : "Not Available"}</p>

        </div>

      ))}

    </div>
  );
}

export default Doctors;
