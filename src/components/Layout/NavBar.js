import React from 'react';
import './NavBar.css';
import HomeIcon from '@mui/icons-material/Home';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
import PersonIcon from '@mui/icons-material/Person';

const NavBar = () => {
  return (
    <nav className="navbar">
      <div className="nav-logo">
        <h1>UpTodo</h1>
      </div>
      <div className="nav-links">
        <button className="nav-item active">
          <HomeIcon />
          <span>Home</span>
        </button>
        <button className="nav-item">
          <CalendarTodayIcon />
          <span>Calendar</span>
        </button>
        <button className="nav-item">
          <PersonIcon />
          <span>Profile</span>
        </button>
      </div>
    </nav>
  );
};

export default NavBar;