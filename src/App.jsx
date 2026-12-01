import "./App.css";

function App() {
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
          <svg className="icon" role="presentation" aria-hidden="true">
            <use href="/icons.svg#social-icon"></use>
          </svg>
          <h2>Kirjaudu sisään</h2>
          <div className="login-options">
            <button>Esihenkilö</button>
            <button>Työntekijä</button>
          </div>
        </div>
      </section>

      <div className="ticks"></div>
      <section id="spacer"></section>
    </>
  );
}

export default App;
