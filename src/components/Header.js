import React from 'react';

const Header = () => (
  <header className="header">
    {/* Load the logo directly from the public folder */}
    <img src="/logo.svg" alt="She Hacks Logo" className="logo-img" />

    <nav>
      <ul>
        <li>Home</li>
        <li>About</li>
        <li>Agenda</li>
        <li>Register</li>
      </ul>
    </nav>
  </header>
);

export default Header;
