import React, { useContext, useState } from "react";
import { AuthContext } from "../context/AuthContext";

export default function Home() {
  const { user } = useContext(AuthContext);
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // In a real app, you'd send this data via an API
    setSubmitted(true);
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <div className="card" style={{ marginTop: "2rem" }}>
      <div className="profile" style={{ alignItems: "flex-start" }}>
        <img
          src="/images/profile.jpg"
          alt="Anushka Gahukar"
          style={{
            borderRadius: "50%",
            width: "340px",
            height: "180px",
            objectFit: "fill",
            border: "3px solid #312e81",
            boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
          }}

        />

        <div>
          <h1 style={{ margin: 0, color: "#1e293b" }}>Anushka Gahukar</h1>
          <div className="small" style={{ fontWeight: 500, color: "#475569" }}>
            Student at Symbiosis Institute of Technology, Nagpur — Computer
            Science & Engineering
          </div>
          <p style={{ marginTop: 10, lineHeight: 1.7 }}>
            I’m a passionate CSE student interested in Web Development, Data
            Structures, and Artificial Intelligence. Skilled in{" "}
            <strong>
              JavaScript, CSS, C, SQL, Python, Data Structures, and Web
              Development.
            </strong>
          </p>
          <a
            href="https://www.linkedin.com/in/anushka-gahukar-aa553b293/"
            target="_blank"
            rel="noreferrer"
            className="btn"
            style={{
              background: "linear-gradient(90deg,#1e1b4b,#312e81)",
              marginTop: 8,
            }}
          >
            Linkedin Profile
          </a>

          <a
            href="https://github.com/anushkagahukar"
            target="_blank"
            rel="noreferrer"
            className="btn"
            style={{
              background: "linear-gradient(90deg,#1e1b4b,#312e81)",
              marginTop: 8,
            }}
          >
            GitHub Profile
          </a>
        </div>
      </div>

      <hr style={{ margin: "1.5rem 0" }} />

      <section id="skills">
        <h3 style={{ color: "#312e81" }}>💡 Skills</h3>
        <div className="skills" style={{ marginTop: "0.5rem" }}>
          {[
            "JavaScript",
            "CSS",
            "C Programming",
            "SQL",
            "Python",
            "React.js",
            "Node.js",
            "Express.js",
            "MongoDB",
            "Data Structures",
            "Web Development",
          ].map((skill) => (
            <span
              key={skill}
              style={{
                display: "inline-block",
                background: "#1e1b4b",
                color: "white",
                padding: "0.4rem 0.9rem",
                borderRadius: "8px",
                margin: "0.3rem",
                fontSize: "0.9rem",
              }}
            >
              {skill}
            </span>
          ))}
        </div>
      </section>

      <hr style={{ margin: "1.5rem 0" }} />

      <section id="certifications">
        <h3 style={{ color: "#312e81" }}>🏅 Certifications & Achievements</h3>
        <ul style={{ lineHeight: 1.8 }}>
          <li>
            Published IEEE paper:{" "}
            <a
              href="https://ieeexplore.ieee.org/document/11203604"
              target="_blank"
              rel="noreferrer"
            >
              Techno-Psychological Dynamics: Understanding Human Interaction with
              Technology
            </a>
          </li>
          <li>Active ACM Club member and hackathon participant</li>
          <li>Completed Coursera Machine Learning course</li>
          <li>Developed multiple full-stack and portfolio web apps</li>
          <li>Data Structures & Algorithms proficiency certificate (C language)</li>
        </ul>
      </section>

      <hr style={{ margin: "1.5rem 0" }} />

      <section id="contact">
        <h3 style={{ color: "#312e81" }}>📩 Contact Me</h3>
        {!submitted ? (
          <form
            onSubmit={handleSubmit}
            style={{
              display: "grid",
              gap: "0.8rem",
              maxWidth: 450,
              marginTop: "0.5rem",
            }}
          >
            <input
              className="input"
              placeholder="Your Name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              required
            />
            <input
              className="input"
              type="email"
              placeholder="Your Email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              required
            />
            <textarea
              className="input"
              placeholder="Your Message"
              rows={4}
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              required
            />
            <button
              type="submit"
              className="btn"
              style={{
                background: "linear-gradient(90deg,#1e1b4b,#312e81)",
              }}
            >
              Send Message
            </button>
          </form>
        ) : (
          <div style={{ color: "green", marginTop: "1rem" }}>
            ✅ Thank you for contacting me! I’ll get back to you soon.
          </div>
        )}
      </section>

      <hr style={{ margin: "1.5rem 0" }} />

      <div style={{ marginTop: "1rem" }}>
        <strong>Current user:</strong>{" "}
        {user ? `${user.name} (${user.email})` : "Not signed in"}
      </div>
    </div>
  );
}
