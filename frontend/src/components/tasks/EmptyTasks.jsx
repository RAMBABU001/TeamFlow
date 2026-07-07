import {
  Box,
  Typography,
} from "@mui/material";

import AssignmentIcon from "@mui/icons-material/Assignment";

function EmptyTasks() {

  return (

    <Box
      sx={{
        textAlign: "center",
        py: 8,
      }}
    >

      <AssignmentIcon
        sx={{
          fontSize: 90,
          color: "#00bfff",
        }}
      />

      <Typography
        variant="h5"
        mt={2}
        fontWeight="bold"
      >
        No Tasks Found
      </Typography>

      <Typography
        color="text.secondary"
        mt={1}
      >
        Create your first task.
      </Typography>

    </Box>

  );
}

export default EmptyTasks;