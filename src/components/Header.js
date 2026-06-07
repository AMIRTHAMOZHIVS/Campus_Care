import React from 'react';
import { Moon, Search, Sun, UserCircle2 } from 'lucide-react';

export default function Header({ theme, toggleTheme }) {
  return (
    <header className="topbar">
      <div>
        <p className="eyebrow">Facility Operations</p>
        <h2>Complaint management dashboard</h2>
      </div>

      <div className="topbar-actions">
        <label className="searchbar">
          <Search size={16} />
          <input placeholder="Search complaints, ID, category" />
        </label>

        <button className="icon-btn" onClick={toggleTheme}>
          {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
        </button>

        <button className="profile-btn">
          <UserCircle2 size={18} />
          <span>Admin</span>
        </button>
      </div>
    </header>
  );
}