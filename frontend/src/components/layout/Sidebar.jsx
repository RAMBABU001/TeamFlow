import {
  Dashboard,
  Folder,
  Task,
  Analytics,
  Notifications,
  Person,
  Settings,
  Logout,
} from "@mui/icons-material";

import { Box, List, ListItemButton, ListItemIcon, ListItemText, Typography } from "@mui/material";
import { Link } from "react-router-dom";
import ViewKanban from "@mui/icons-material/ViewKanban";
import CalendarMonth from "@mui/icons-material/CalendarMonth";
import GroupsIcon from "@mui/icons-material/Groups";
import NotificationsIcon from "@mui/icons-material/Notifications";
import { useAuth } from "../../context/AuthContext";
import { useNavigate } from "react-router-dom";

const menu = [
  { text: "Dashboard", icon: <Dashboard />, path: "/dashboard" },
  { text: "Projects", icon: <Folder />, path: "/projects" },
  { text: "Tasks", icon: <Task />, path: "/tasks" },
  { text: "Analytics", icon: <Analytics />, path: "/analytics" },
  { text: "Profile", icon: <Person />, path: "/profile" },
  { text: "Settings", icon: <Settings />, path: "/settings" },
  {
text:"Kanban",
icon:<ViewKanban/>,
path:"/kanban"
},
{
  text: "Notifications",
  icon: <NotificationsIcon />,
  path: "/notifications",
},
  {
  text: "Calendar",
  icon: <CalendarMonth />,
  path: "/calendar",
},
{
  text: "Team",
  icon: <GroupsIcon />,
  path: "/team",
},
];

function Sidebar() {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <Box
      sx={{
        width: 260,
        height: "100vh",
        background: "#0d111f",
        borderColor: "divider",
        color: "#fff",
      }}
    >
     <Typography
  variant="h5"
  fontWeight="bold"
  sx={{
    textAlign: "center",
    py: 3,
  }}
>
  TeamFlow
</Typography>

      <List>
        {menu.map((item) => (
          <ListItemButton
            key={item.text}
            component={Link}
            to={item.path}
          >
            <ListItemIcon sx={{ color: "#00bfff" }}>
              {item.icon}
            </ListItemIcon>

            <ListItemText primary={item.text} />
          </ListItemButton>
        ))}

        <ListItemButton onClick={handleLogout}>
  <ListItemIcon sx={{ color: "#ff4d6d" }}>
    <Logout />
  </ListItemIcon>

  <ListItemText primary="Logout" />
</ListItemButton>
      </List>
    </Box>
  );
}

export default Sidebar;