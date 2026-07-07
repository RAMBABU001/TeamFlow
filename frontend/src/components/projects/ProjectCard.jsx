import {
  Card,
  CardContent,
  Typography,
  Chip,
  Stack,
  Avatar,
  AvatarGroup,
  Box,
  IconButton,
} from "@mui/material";

import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";

function ProjectCard({ project, onEdit, onDelete }) {
  return (
    <Card
      sx={{
        borderRadius: 4,
        bgcolor: "background.paper",
        color: "text.primary",
        transition: "0.3s",
        "&:hover": {
          transform: "translateY(-6px)",
          boxShadow: "0 10px 25px rgba(0,191,255,.25)",
        },
      }}
    >
      <CardContent>

        <Typography variant="h6" fontWeight="bold">
          {project.title}
        </Typography>

        <Typography
          color="text.secondary"
          mt={1}
          sx={{ minHeight: 45 }}
        >
          {project.description || "No description"}
        </Typography>

        <Stack
          direction="row"
          justifyContent="space-between"
          mt={3}
        >
          <Chip
            label={project.status}
            color={
              project.status === "Completed"
                ? "success"
                : project.status === "In Progress"
                ? "primary"
                : "warning"
            }
          />

          <Chip
            label={project.priority}
            color={
              project.priority === "High"
                ? "error"
                : project.priority === "Medium"
                ? "warning"
                : "success"
            }
          />
        </Stack>

        <Stack
          direction="row"
          justifyContent="space-between"
          alignItems="center"
          mt={3}
        >
          <AvatarGroup max={4}>
            {project.members?.map((member) => (
              <Avatar key={member._id || member.email}>
                {member?.name?.charAt(0)?.toUpperCase() || "U"}
              </Avatar>
            ))}
          </AvatarGroup>

          <Stack direction="row" spacing={1} alignItems="center">
            <CalendarMonthIcon fontSize="small" />

            <Typography variant="body2">
              {project.dueDate
                ? new Date(project.dueDate).toLocaleDateString()
                : "No Due Date"}
            </Typography>
          </Stack>
        </Stack>

        <Box
          sx={{
            display: "flex",
            justifyContent: "flex-end",
            mt: 2,
            gap: 1,
          }}
        >
          <IconButton
            color="primary"
            onClick={() => onEdit && onEdit(project)}
          >
            <EditIcon />
          </IconButton>

          <IconButton
            color="error"
            onClick={() => onDelete && onDelete(project._id)}
          >
            <DeleteIcon />
          </IconButton>
        </Box>

      </CardContent>
    </Card>
  );
}

export default ProjectCard;