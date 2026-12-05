import React from "react";
import { Fade } from "react-reveal";
import "./PersonalProjects.css";

export default function PersonalProjects({ theme }) {
  return (
    <main className="personal-projects-main">
      <Fade bottom duration={2000} distance="20px">
        <h1 className="personal-projects-header" style={{ color: theme.text }}>
          My Personal Project
        </h1>
      </Fade>
      <Fade bottom duration={2000} distance="20px">
        <section
          className="personal-project-card"
          style={{ backgroundColor: theme.highlight }}
        >
          <h2 style={{ color: theme.text }}>MyPortfolio</h2>
          <p style={{ color: theme.secondaryText }}>
            A personal portfolio website I built to present my background,
            skills, experience, and projects.
          </p>
          <div className="personal-project-links">
            <a
              href="https://my-portfolio-vishal-c7cf.vercel.app"
              target="_blank"
              rel="noopener noreferrer"
            >
              View Live Portfolio
            </a>
            <a
              href="https://github.com/codewithvishal-26/MyPortfolio"
              target="_blank"
              rel="noopener noreferrer"
            >
              View Project
            </a>
          </div>
        </section>
      </Fade>
    </main>
  );
}
