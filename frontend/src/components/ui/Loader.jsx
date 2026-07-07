import { Box, CircularProgress, Typography } from "@mui/material";

function Loader({ text = "Loading..." }) {
  return (
    <Box
      sx={{
        minHeight: "50vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        gap: 2,
      }}
    >
      <CircularProgress
        size={50}
        sx={{
          color: "#00bfff",
        }}
      />

      <Typography color="text.secondary">
        {text}
      </Typography>
    </Box>
  );
}

export default Loader;