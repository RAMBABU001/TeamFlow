import { Box, Typography } from "@mui/material";

function TaskEvent({ event }) {
  const getColor = () => {
    switch (event.priority) {
      case "High":
        return "#ef4444";
      case "Medium":
        return "#f59e0b";
      case "Low":
        return "#22c55e";
      default:
        return "#3b82f6";
    }
  };

  return (
    <Box
      sx={{
        bgcolor: getColor(),
        color: "#fff",
        p: 0.5,
        borderRadius: 1,
        overflow: "hidden",
      }}
    >
      <Typography
        variant="caption"
        fontWeight="bold"
      >
        {event.title}
      </Typography>
    </Box>
  );
}

export default TaskEvent;