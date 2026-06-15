import {
  AppBar,
  Toolbar,
  Typography,
  Avatar,
  IconButton
} from "@mui/material";

import NotificationsIcon
import NotificationsIcon from "@mui/icons-material/Notifications";

export default function Navbar() {
  return (
    <AppBar
      position="static"
      elevation={1}
      color="inherit"
    >
      <Toolbar>

        <Typography
          variant="h6"
          sx={{ flexGrow: 1 }}
        >
          Content Publishing System
        </Typography>

        <IconButton>
          <NotificationsIcon />
        </IconButton>

        <Avatar sx={{ ml: 2 }}>
          S
        </Avatar>

      </Toolbar>
    </AppBar>
  );
}