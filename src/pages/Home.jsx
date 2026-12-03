import { useState } from "react";
import "../App.css";
//import { Link } from "react-router-dom";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase";

function Home() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  async function handleLogin(event) {
    event.preventDefault();
    setError("");

    try {
      await signInWithEmailAndPassword(auth, email, password);
    } catch (error) {
        setError("Virheellinen sähköposti tai salasana");
        console.error("Uloskirjautuminen epäonnistui:", error);
    }
  }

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
          <form onSubmit={handleLogin} className="login-form">
            <label htmlFor="email">Sähköposti:</label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
            />
            <label htmlFor="password">Salasana:</label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
            />
            <button type="submit">Kirjaudu</button>

            {error && <p>{error}</p>}
          </form>
        </div>
      </section>

      <div className="ticks"></div>
      <section id="spacer"></section>
    </>
  );
}

export default Home;
