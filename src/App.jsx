import { useEffect, useState } from "react";
import profile from "./profile.png";
import "./App.css";

function App() {
  const email = "nitheeshkommuri8@email.com";
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    await navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  useEffect(() => {
    const sections = document.querySelectorAll(".animate");
    sections.forEach((el, index) => {
      el.style.animationDelay = `${0.2 + index * 0.2}s`;
      el.classList.add("visible");
    });
  }, []);

  return (
    <div className="wrapper">
      <div className="content">

        <section className="intro animate">
          <img src={profile} alt="Nitheesh" className="avatar" />

          <div className="intro-text">
            <h1>Hi, I'm Nitheesh.</h1>
            <p className="role">Software Engineer | Curious Builder</p>

            <div className="email-card">
              <span className="email-text">{email}</span>
              <button onClick={copyEmail} className="copy-btn">
                {copied ? "✓" : "⧉"}
              </button>
            </div>
          </div>
        </section>

        <section className="about animate">
          <p>
            I am currently a final-year B.Tech student at Bharath University.
            I have experience in building and deploying reliable APIs and scalable systems.
          </p>

          <p>
            I enjoy building solutions, exploring distributed systems, and
            spending time on music, origami, and gaming.
          </p>

          <p>
            You can find my work on{" "}
            <a href="https://github.com/nitheesh082004" target="_blank">GitHub</a>,{" "}
            connect on{" "}
            <a href="https://www.linkedin.com/in/kommuri-nitheesh-bba735375/" target="_blank">LinkedIn</a>,{" "}
            view my{" "}
            <a href="/resume.pdf" target="_blank">resume</a>,{" "}
            or reach me on{" "}
            <a href="https://web.telegram.org/k/" target="_blank">Telegram</a>.
          </p>

          <p className="updated">Updated February 2026</p>
        </section>

      </div>
    </div>
  );
}

export default App;