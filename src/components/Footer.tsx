import { Github, Linkedin, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="footer" style={{ borderTop: '1px solid var(--border-light)', background: 'var(--bg-secondary)' }}>
      <div className="footer-inner">
        {/* Left */}
        <p className="footer-left">
          © {new Date().getFullYear()} Aparna Singh. Built with impact.
        </p>

        {/* Center Icons */}
        <div className="footer-icons">
          <a href="https://github.com/TinkerTechie/" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
            <Github size={20} />
          </a>
          <a href="https://www.linkedin.com/in/aparna-singh15147a324/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
            <Linkedin size={20} />
          </a>
          <a href="mailto:aparna.singh2024@nist.rishihood.edu.in" aria-label="Email">
            <Mail size={20} />
          </a>
        </div>

        {/* Right */}
        <p className="footer-right">
          React, Vite & Framer Motion
        </p>
      </div>
    </footer>
  );
}
