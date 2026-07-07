import {
  Box,
  Typography,
} from "@mui/material";

import FolderOpenIcon from "@mui/icons-material/FolderOpen";

function EmptyProjects() {
  return (
    <Box
      sx={{
        textAlign: "center",
        py: 8,
      }}
    >
      <FolderOpenIcon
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
        No Projects Found
      </Typography>

      <Typography
        color="text.secondary"
        mt={1}
      >
        Create your first project.
      </Typography>

    </Box>
  );
}

export default EmptyProjects;