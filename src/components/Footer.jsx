import React from 'react';
import { Mail } from 'lucide-react';
import { Github, Linkedin, Twitter } from './BrandIcons';
import './Footer.css';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-container container">
        <p className="copyright">
          &copy; {currentYear} LimJuYoung.Portfolio. All rights reserved.
        </p>
        <div className="social-links">
          <a href="https://github.com" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
            <Github size={20} />
          </a>
        </div>
      </div>
    </footer>
  );
}
