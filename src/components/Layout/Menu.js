import React, { useState } from 'react';
import './Menu.css';
import IconButton from '@mui/material/IconButton';
import MenuIcon from '@mui/icons-material/Menu';
import Drawer from '@mui/material/Drawer';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import PersonIcon from '@mui/icons-material/Person';
import InfoIcon from '@mui/icons-material/Info';
import PaletteIcon from '@mui/icons-material/Palette';
import NotificationsIcon from '@mui/icons-material/Notifications';
import { useTheme } from '../../context/ThemeContext';

const Menu = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();

  const menuItems = [
    { text: 'Profile', icon: <PersonIcon />, onClick: () => console.log('Profile clicked') },
    { text: 'About', icon: <InfoIcon />, onClick: () => console.log('About clicked') },
    { text: 'Appearance', icon: <PaletteIcon />, onClick: toggleTheme },
    { text: 'Notifications', icon: <NotificationsIcon />, onClick: () => console.log('Notifications clicked') },
  ];

  return (
    <>
      <IconButton
        className="menu-button"
        edge="start"
        color="inherit"
        aria-label="menu"
        onClick={() => setIsOpen(true)}
      >
        <MenuIcon />
      </IconButton>

      <Drawer
        anchor="left"
        open={isOpen}
        onClose={() => setIsOpen(false)}
        classes={{
          paper: 'menu-drawer'
        }}
      >
        <List className="menu-list">
          {menuItems.map((item) => (
            <ListItem 
              button 
              key={item.text} 
              onClick={() => {
                item.onClick();
                setIsOpen(false);
              }}
            >
              <ListItemIcon className="menu-icon">{item.icon}</ListItemIcon>
              <ListItemText primary={item.text} />
            </ListItem>
          ))}
        </List>
      </Drawer>
    </>
  );
};

export default Menu;