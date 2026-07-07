import {
  Box,
  Typography,
} from "@mui/material";

import NotificationsNoneIcon from "@mui/icons-material/NotificationsNone";

function EmptyNotifications() {

  return (

    <Box
      sx={{
        py: 10,
        textAlign: "center",
      }}
    >

      <NotificationsNoneIcon
        sx={{
          fontSize: 90,
          color: "primary.main",
          opacity: .8,
        }}
      />

      <Typography
        variant="h5"
        fontWeight="bold"
        mt={3}
      >
        No Notifications
      </Typography>

      <Typography
        variant="body1"
        color="text.secondary"
        mt={1}
      >
        You're all caught up.
      </Typography>

      <Typography
        variant="body2"
        color="text.secondary"
        mt={1}
      >
        New notifications will appear here automatically.
      </Typography>

    </Box>

  );

}

export default EmptyNotifications;