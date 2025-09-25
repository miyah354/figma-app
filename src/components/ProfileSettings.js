import React, { useState } from 'react';
import './ProfileSettings.css';
import EditProfileModal from './EditProfileModal';
import PersonIcon from '@mui/icons-material/Person';
import NotificationsIcon from '@mui/icons-material/Notifications';
import SecurityIcon from '@mui/icons-material/Security';
import PaletteIcon from '@mui/icons-material/Palette';
import InfoIcon from '@mui/icons-material/Info';
import LogoutIcon from '@mui/icons-material/Logout';
import KeyboardArrowRightIcon from '@mui/icons-material/KeyboardArrowRight';

const ProfileSettings = () => {
  const [isEditProfileOpen, setIsEditProfileOpen] = useState(false);
  const [currentTheme, setCurrentTheme] = useState('dark');
  const [userData, setUserData] = useState({
    name: 'John Doe',
    email: 'john.doe@example.com',
    avatar: 'https://via.placeholder.com/80'
  });

  const handleThemeChange = () => {
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    setCurrentTheme(newTheme);
    // Here you would update your app's theme
    document.documentElement.setAttribute('data-theme', newTheme);
  };

  const handleUpdateProfile = (newUserData) => {
    setUserData(newUserData);
  };

  const menuItems = [
    {
      icon: <PersonIcon />,
      title: 'Profile',
      subtitle: 'Update your profile details',
    },
    {
      icon: <NotificationsIcon />,
      title: 'Notification',
      subtitle: 'Customize your notifications',
    },
    {
      icon: <SecurityIcon />,
      title: 'Security',
      subtitle: 'Change your security preferences',
    },
    {
      icon: <PaletteIcon />,
      title: 'Appearance',
      subtitle: 'Customize the app theme',
    },
    {
      icon: <InfoIcon />,
      title: 'About',
      subtitle: 'About UpTodo',
    },
  ];

  return (
    <div className="profile-settings">
      <div className="profile-header">
        <div className="profile-avatar" onClick={() => setIsEditProfileOpen(true)}>
          <img src={userData.avatar} alt="Profile" />
          <div className="avatar-edit">
            <PersonIcon />
          </div>
        </div>
        <div className="profile-info">
          <h2>{userData.name}</h2>
          <p>{userData.email}</p>
        </div>
      </div>

      <EditProfileModal
        isOpen={isEditProfileOpen}
        onClose={() => setIsEditProfileOpen(false)}
        currentUser={userData}
        onSave={handleUpdateProfile}
      />

      <div className="settings-menu">
        {menuItems.map((item, index) => (
          <div
            key={item.title}
            className="menu-item"
            onClick={() => {
              if (item.title === 'Profile') {
                setIsEditProfileOpen(true);
              } else if (item.title === 'Appearance') {
                handleThemeChange();
              }
            }}
          >
            <div className="menu-item-left">
              <div className="menu-icon">
                {item.icon}
              </div>
              <div className="menu-text">
                <h3>{item.title}</h3>
                <p>{item.subtitle}</p>
                {item.title === 'Appearance' && (
                  <span className="theme-indicator">
                    {currentTheme === 'dark' ? 'Dark Theme' : 'Light Theme'}
                  </span>
                )}
              </div>
            </div>
            <KeyboardArrowRightIcon />
          </div>
        ))}
      </div>

      <button className="logout-button">
        <LogoutIcon />
        <span>Logout</span>
      </button>
    </div>
  );
};

export default ProfileSettings;
