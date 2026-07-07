import {
  Card,
  CardContent,
  Typography,
  Stack,
  Avatar,
  Chip,
} from "@mui/material";

function ActivityCard({ activity }) {

  return (

    <Card
      sx={{
        bgcolor: "background.paper",
        color: "#fff",
        mb: 2,
        borderRadius: 3,
        borderColor: "divider",

        "&:hover": {
          transform: "translateY(-3px)",
          transition: ".25s",
          boxShadow:
            "0 10px 25px rgba(0,191,255,.18)",
        },
      }}
    >

      <CardContent>

        <Stack
          direction="row"
          spacing={2}
          alignItems="center"
        >

          <Avatar
            sx={{
              bgcolor: "primary.main",
            }}
          >
            {activity.user?.name
              ?.charAt(0)
              ?.toUpperCase()}
          </Avatar>

          <Stack flex={1}>

            <Typography
              fontWeight="bold"
            >
              {activity.user?.name}
            </Typography>

            <Typography
              variant="caption"
              color="text.secondary"
            >
              {new Date(
                activity.createdAt
              ).toLocaleString()}
            </Typography>

          </Stack>

          <Chip
            label={activity.action}
            color="primary"
            size="small"
          />

        </Stack>

        <Typography
          mt={2}
          color="#d1d5db"
        >
          {activity.description}
        </Typography>

      </CardContent>

    </Card>

  );

}

export default ActivityCard;