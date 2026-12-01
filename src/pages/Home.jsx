
import "../App.css";
import { Link } from "react-router-dom";

function Home() {
  return (
    <>
      <section id="center">
        <div>
          <h1>KotoClean</h1>
          <p>Työpisteiden ja työvuorojen hallintajärjestelmä</p>
        </div>
      </section>

      <div className="ticks"></div>

      <section id="next-steps">
        <div id="center">
          <h2>Kirjaudu sisään</h2>

          <div className="login-options">
            <Link to="/manager">Esihenkilö</Link>
            <Link to="/employee">Työntekijä</Link>
          </div>
        </div>
      </section>

      <div className="ticks"></div>
      <section id="spacer"></section>
    </>
  );
}

export default Home;
