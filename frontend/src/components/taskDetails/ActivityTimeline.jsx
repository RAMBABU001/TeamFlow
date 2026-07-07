import {
  Paper,
  Typography,
} from "@mui/material";

function ActivityTimeline() {
  return (
    <Paper
      sx={{
        mt: 2,
        p: 2,
        bgcolor: "background.paper",
        color: "#fff",
      }}
    >
      <Typography color="text.secondary">
        Activity Timeline Coming Soon...
      </Typography>
    </Paper>
  );
}

export default ActivityTimeline;