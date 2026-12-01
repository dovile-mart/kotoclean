import { Link } from "react-router-dom";

function Manager() {
  return (
    <main>
      <Link to="/" className="back-button">
        Etusivulle
      </Link>
      <h1>KotoClean</h1>
      <h2>Esihenkilön näkymä</h2>
      <p>Tervetuloa esihenkilön työpöydälle!</p>
    </main>
  );
}

export default Manager;
