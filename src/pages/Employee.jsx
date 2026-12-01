import { Link } from "react-router-dom";

function Employee() {
  return (
    <main>
      <Link to="/" className="back-button">
        Etusivulle
      </Link>
      <h1>KotoClean</h1>
      <h2>Työntekijän näkymä</h2>
      <p>Tervetuloa työntekijän työpöydälle!</p>
    </main>
  );
}

export default Employee;
