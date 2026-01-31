import { useApp } from "../context/AppContext";

function Calendar() {

  const { appointments } = useApp();

  return (
    <div className="container">

      <h2>Calendar</h2>

      {appointments.map((a) => (

        <p key={a.id}>
          {a.date} - {a.name} ({a.doctor})
        </p>

      ))}

    </div>
  );
}

export default Calendar;
