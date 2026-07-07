import {
  Box,
  Avatar,
  Typography,
  Stack,
} from "@mui/material";

import { useAuth } from "../../context/AuthContext";
import { useNavigate } from "react-router-dom";
import SearchBar from "../search/SearchBar";
import ThemeSwitch from "../theme/ThemeSwitch";

function Navbar() {

  const { user } = useAuth();
  const navigate = useNavigate();

  return (
    <Box
      sx={{
        height: 70,
        bgcolor: "background.paper",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        px: 4,
        borderBottom: 1,
        borderColor: "divider",
      }}
    >
      <Box
  sx={{
    display: "flex",
    alignItems: "center",
    gap: 5,
  }}
>

  <Typography
    variant="h5"
    fontWeight="bold"
    color="text.primary"
  >
    TeamFlow
  </Typography>

  <SearchBar />

</Box>

      <Stack
  direction="row"
  spacing={3}
  alignItems="center"
>

  <ThemeSwitch />

  <Stack
    direction="row"
    spacing={2}
    alignItems="center"
    sx={{
      cursor: "pointer",
    }}
    onClick={() => navigate("/profile")}
  >

    <Box
      sx={{
        textAlign: "right",
      }}
    >

      <Typography fontWeight="bold">
        {user?.name}
      </Typography>

      <Typography
        variant="caption"
        color="text.secondary"
      >
        {user?.role}
      </Typography>

    </Box>

    <Avatar
      src={user?.profileImage}
      sx={{
        bgcolor: "primary.main",
      }}
    >
      {!user?.profileImage &&
        user?.name?.charAt(0).toUpperCase()}
    </Avatar>

  </Stack>

</Stack>
    </Box>
  );
}

export default Navbar;