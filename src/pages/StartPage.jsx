import { Link } from "react-router";

function StartPage() {
  return (
    <>
      <section className="hero">
        <div>
          <h1>Präsentieren, gesteuert vom Handy</h1>
          <p className="muted">
            Lade deine Präsentation hoch, schreib Notizen zu jeder Folie und steuere
            sie beim Vortrag mit dem Handy.
          </p>
          <Link className="btn btn-primary" to="/presentations">
            Zu den Präsentationen
          </Link>
        </div>
        <img
          className="hero-image"
          src="/hero.svg"
          alt="Ein Laptop zeigt eine Folie, daneben steuert ein Handy mit Notizen und Weiter-Taste die Präsentation."
        />
      </section>

      <ol className="steps">
        <li>
          <h3>Hochladen</h3>
          <p className="muted">PowerPoint-Datei hochladen oder die Folien selbst anlegen.</p>
        </li>
        <li>
          <h3>Notizen schreiben</h3>
          <p className="muted">Zu jeder Folie schreibst du, was du sagen willst.</p>
        </li>
        <li>
          <h3>Präsentieren</h3>
          <p className="muted">Am PC zeigen, auf dem Handy die Notizen lesen und weiterklicken.</p>
        </li>
      </ol>
    </>
  );
}

export default StartPage;
