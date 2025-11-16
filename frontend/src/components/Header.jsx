import React from 'react';
// --- 2. Import the new LogoIcon ---
import { LogoIcon, PlusIcon, LogoutIcon } from './icons';

const Header = ({ onAddBookClick, onLogout, username }) => (
  <header className="header">
    <nav className="header-nav">
      <div className="header-logo">
        {/* --- 3. Use the new LogoIcon --- */}
        <LogoIcon />
        {/* --- 4. Use the new name --- */}
        <span>ShelfSync</span>
      </div>
      <div className="header-actions">
        <span className="user-display-name">Hi, {username}!</span>
        <button
          onClick={onLogout}
          className="button-secondary"
        >
          <LogoutIcon /> Logout
        </button>
        <button
          onClick={onAddBookClick}
          className="button-primary"
        >
          <PlusIcon /> Add Book
        </button>
      </div>
    </nav>
  </header>
);

export default Header;