import { Link } from "react-router-dom";
import {employees, workplaces} from "../data/demoData.js";

function Manager() {
  return (
    <main>
      <Link to="/" className="back-button">
        Etusivulle
      </Link>
      <h1>KotoClean</h1>
      <h2>Esihenkilön näkymä</h2>
          <p>Tervetuloa esihenkilön työpöydälle!</p>
          <h3>Työpisteet</h3>

      {workplaces.map((workplace) => (
        <details key={workplace.id}>
          <summary>{workplace.name}</summary>

          <h4>Vakituiset työntekijät</h4>
          <ul>
            {workplace.permanentEmployees.map((employeeId) => {
              const employee = employees.find(
                (employee) => employee.id === employeeId
              );

              return <li key={employee.id}>{employee.name}</li>;
            })}
          </ul>

          <h4>Sijaiset</h4>
          <ul>
            {workplace.substituteEmployees.map((employeeId) => {
              const employee = employees.find(
                (employee) => employee.id === employeeId
              );

              return <li key={employee.id}>{employee.name}</li>;
            })}
          </ul>
        </details>
      ))}
    </main>
  );
}

export default Manager;
