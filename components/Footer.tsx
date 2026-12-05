import React from 'react';

const Footer: React.FC = () => (
  <footer className="editorial-footer">
    <div className="editorial-wrap flex flex-col gap-3 font-mono text-xs uppercase tracking-wider sm:flex-row sm:items-center sm:justify-between">
      <p>© {new Date().getFullYear()} Muhammad Ayaan</p>
      <div className="flex flex-wrap gap-5">
        <a href="#main-content" className="inline-flex min-h-11 items-center hover:underline">Back to top</a>
        <a href="mailto:muhammedayaan213@gmail.com" className="inline-flex min-h-11 items-center hover:underline">Email</a>
      </div>
    </div>
  </footer>
);

export default Footer;
