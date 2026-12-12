import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import ArrowDropDownIcon from '@mui/icons-material/ArrowDropDown';
import NotificationsIcon from '@mui/icons-material/Notifications';
import SearchIcon from '@mui/icons-material/Search';
import { Box, Button, IconButton, Typography } from '@mui/material';
import './Header.css';

function Header() {
  return (
    <Box component="header" className="netflix-header">
      <Typography
        component="a"
        className="netflix-logo"
        href="#home"
        aria-label="Netflix home"
        sx={{ fontFamily: 'inherit' }}
      >
        NETFLIX
      </Typography>

      <Box component="nav" className="header-navigation" aria-label="Main navigation">
        <Button component="a" className="active" href="#home" aria-current="page">Home</Button>
        <Button component="a" href="#shows">TV Shows</Button>
        <Button component="a" href="#movies">Movies</Button>
        <Button component="a" href="#new-popular">New &amp; Popular</Button>
        <Button component="a" href="#my-list">My List</Button>
      </Box>

      <Box className="header-actions">
        <IconButton className="header-icon-button search-button" aria-label="Search">
          <SearchIcon />
        </IconButton>
        <Button className="kids-button">Kids</Button>
        <IconButton className="header-icon-button notification-button" aria-label="Notifications">
          <NotificationsIcon />
        </IconButton>
        <IconButton className="profile-button" aria-label="Profile menu">
          <AccountCircleIcon className="profile-avatar" />
          <ArrowDropDownIcon className="profile-chevron" />
        </IconButton>
      </Box>
    </Box>
  );
}

export default Header;
