import {
  Card,
  CardContent,
  Typography,
  Chip,
  Stack,
} from "@mui/material";

import { markAsRead } from "../../api/notificationApi";

function NotificationCard({
  notification,
  onRead,
}) {

  const handleClick = async () => {

    if (notification.isRead) return;

    try {

      await markAsRead(
        notification._id
      );

     onRead();

    } catch (err) {

      console.log(err);

    }

  };

  return (

    <Card

      onClick={handleClick}

      sx={{

        mb: 2,

        cursor: "pointer",

        bgcolor: "background.paper",

        color: "text.primary",

        borderRadius: 3,

        border: "1px solid",

        borderColor: notification.isRead

          ? "divider"

          : "primary.main",

        transition: ".25s",

        "&:hover": {

          transform: "translateY(-3px)",

          boxShadow:
            "0 10px 25px rgba(0,191,255,.18)",

        },

      }}

    >

      <CardContent>

        <Stack
          direction="row"
          justifyContent="space-between"
          alignItems="center"
        >

          <Typography
            variant="h6"
            fontWeight="bold"
          >
            {notification.title}
          </Typography>

          <Chip
            label={
              notification.isRead
                ? "Read"
                : "Unread"
            }
            color={
              notification.isRead
                ? "success"
                : "warning"
            }
            size="small"
          />

        </Stack>

        <Typography
          mt={2}
          color="text.secondary"
        >
          {notification.message}
        </Typography>

        <Typography
          mt={2}
          variant="caption"
          color="text.secondary"
        >
          {new Date(
            notification.createdAt
          ).toLocaleString()}
        </Typography>

      </CardContent>

    </Card>

  );

}

export default NotificationCard;