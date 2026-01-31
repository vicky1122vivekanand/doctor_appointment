import { createContext, useContext, useState } from "react";

const AppContext = createContext();

export function AppProvider({ children }) {

  const [user, setUser] = useState(null);

  const [doctors, setDoctors] = useState([
    { id: 1, name: "Dr. Sharma", dept: "Cardiology", available: true },
    { id: 2, name: "Dr. Verma", dept: "Dental", available: true },
    { id: 3, name: "Dr. Singh", dept: "Neurology", available: true },
  ]);

  const [appointments, setAppointments] = useState([]);

  // ✅ Logout
  function logout() {
    setUser(null);
  }

  // ✅ Add Doctor
  function addDoctor(doctor) {
    setDoctors([...doctors, { ...doctor, id: Date.now() }]);
  }

  // ✅ Delete Doctor
  function deleteDoctor(id) {
    setDoctors(doctors.filter((d) => d.id !== id));
  }

  return (
    <AppContext.Provider
      value={{
        user,
        setUser,
        logout,
        doctors,
        addDoctor,
        deleteDoctor,
        appointments,
        setAppointments,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => useContext(AppContext);
