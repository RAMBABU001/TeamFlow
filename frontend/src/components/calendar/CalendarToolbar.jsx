import { Box, Button, Typography } from "@mui/material";

function CalendarToolbar({ label, onNavigate, onView }) {
  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        mb: 2,
        flexWrap: "wrap",
        gap: 2,
      }}
    >
      <Box>
        <Button
          variant="outlined"
          onClick={() => onNavigate("PREV")}
        >
          Prev
        </Button>

        <Button
          sx={{ mx: 1 }}
          variant="contained"
          onClick={() => onNavigate("TODAY")}
        >
          Today
        </Button>

        <Button
          variant="outlined"
          onClick={() => onNavigate("NEXT")}
        >
          Next
        </Button>
      </Box>

      <Typography
        variant="h6"
        fontWeight="bold"
      >
        {label}
      </Typography>

      <Box>
        <Button onClick={() => onView("month")}>
          Month
        </Button>

        <Button onClick={() => onView("week")}>
          Week
        </Button>

        <Button onClick={() => onView("day")}>
          Day
        </Button>

        <Button onClick={() => onView("agenda")}>
          Agenda
        </Button>
      </Box>
    </Box>
  );
}

export default CalendarToolbar;