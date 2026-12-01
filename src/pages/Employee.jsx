import { useState } from "react";
import { Link } from "react-router-dom";
import { employees, workplaces } from "../data/demoData.js";

function Employee() {
  const [selectedEmployeeId, setSelectedEmployeeId] = useState(1);
  const currentEmployee = employees.find(
    (employee) => employee.id === Number(selectedEmployeeId),
  );

  const myWorkplaces = workplaces.filter(
    (workplace) =>
      workplace.permanentEmployees.includes(currentEmployee.id) ||
      workplace.substituteEmployees.includes(currentEmployee.id),
  );

  return (
    <main>
      <Link to="/" className="back-button">
        Etusivulle
      </Link>
      <h1>KotoClean</h1>
      <h2>Työntekijän näkymä</h2>

      <label htmlFor="employee-select">Valitse työntekijä:</label>

      <select
        id="employee-select"
        value={selectedEmployeeId}
        onChange={(event) => setSelectedEmployeeId(event.target.value)}
      >
        {employees.map((employee) => (
          <option key={employee.id} value={employee.id}>
            {employee.name}
          </option>
        ))}
      </select>

      <h3>Tervetuloa {currentEmployee.name}!</h3>

      <h4>Työpisteeni:</h4>

      <ul>
        {myWorkplaces.map((workplace) => (
          <li key={workplace.id}>{workplace.name}</li>
        ))}
      </ul>
    </main>
  );
}

export default Employee;
