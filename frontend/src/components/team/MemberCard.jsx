import {
  Card,
  CardContent,
  Avatar,
  Typography,
  Stack,
  Chip,
  Box,
  Button,
} from "@mui/material";

function MemberCard({
  member,
  onEdit,
  onDelete,
}) {
  return (
    <Card
      sx={{
        bgcolor: "background.paper",
        color: "#fff",
        borderRadius: 4,
        transition: ".3s",
        borderColor: "divider",

        "&:hover": {
          transform: "translateY(-6px)",
          boxShadow: "0 10px 25px rgba(0,191,255,.25)",
        },
      }}
    >
      <CardContent>

        <Stack
          alignItems="center"
          spacing={2}
        >

          <Avatar
            sx={{
              width: 70,
              height: 70,
              bgcolor: "primary.main",
              fontSize: 28,
              fontWeight: "bold",
            }}
          >
            {member.name?.charAt(0).toUpperCase()}
          </Avatar>

          <Typography
            variant="h6"
            fontWeight="bold"
          >
            {member.name}
          </Typography>

          <Typography
            color="text.secondary"
            textAlign="center"
          >
            {member.email}
          </Typography>

          <Chip
            label={member.role}
            color="primary"
          />

          <Box
            sx={{
              display: "flex",
              justifyContent: "center",
              gap: 2,
              mt: 2,
              width: "100%",
            }}
          >

            <Button
              variant="outlined"
              color="primary"
              onClick={onEdit}
            >
              Edit
            </Button>

            <Button
              variant="contained"
              color="error"
              onClick={onDelete}
            >
              Delete
            </Button>

          </Box>

        </Stack>

      </CardContent>
    </Card>
  );
}

export default MemberCard;