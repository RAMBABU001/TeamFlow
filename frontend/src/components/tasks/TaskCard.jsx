import {
  Card,
  CardContent,
  Typography,
  Chip,
  Stack,
  Box,
  IconButton,
} from "@mui/material";

import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import VisibilityIcon from "@mui/icons-material/Visibility";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import FolderIcon from "@mui/icons-material/Folder";

function TaskCard({
  task,
  onView,
  onEdit,
  onDelete,
}) {
  return (
    <Card
      sx={{
        borderRadius: 4,
        bgcolor: "background.paper",
       color: "text.primary",
        transition: "0.3s",
        borderColor: "divider",

        "&:hover": {
          transform: "translateY(-6px)",
          boxShadow:
            "0 12px 30px rgba(0,191,255,.25)",
        },
      }}
    >
      <CardContent>

        <Typography
          variant="h6"
          fontWeight="bold"
        >
          {task.title}
        </Typography>

        <Typography
          color="text.secondary"
          mt={1}
          sx={{
            minHeight: 45,
          }}
        >
          {task.description || "No description"}
        </Typography>

        <Stack
          direction="row"
          justifyContent="space-between"
          mt={3}
        >
          <Chip
            label={task.status}
            color={
              task.status === "Done"
                ? "success"
                : task.status === "In Progress"
                ? "primary"
                : task.status === "Review"
                ? "secondary"
                : "warning"
            }
          />

          <Chip
            label={task.priority}
            color={
              task.priority === "High"
                ? "error"
                : task.priority === "Medium"
                ? "warning"
                : "success"
            }
          />
        </Stack>

        <Stack
          direction="row"
          spacing={1}
          alignItems="center"
          mt={3}
        >
          <FolderIcon fontSize="small" />

          <Typography variant="body2">
            {task.project?.title || "No Project"}
          </Typography>
        </Stack>

        <Stack
          direction="row"
          spacing={1}
          alignItems="center"
          mt={2}
        >
          <CalendarMonthIcon fontSize="small" />

          <Typography variant="body2">
            {task.dueDate
              ? new Date(task.dueDate).toLocaleDateString()
              : "No Due Date"}
          </Typography>
        </Stack>

        <Box
          sx={{
            display: "flex",
            justifyContent: "flex-end",
            gap: 1,
            mt: 3,
          }}
        >
          <IconButton
            color="info"
            onClick={() => onView(task)}
          >
            <VisibilityIcon />
          </IconButton>

          <IconButton
            color="primary"
            onClick={() => onEdit(task)}
          >
            <EditIcon />
          </IconButton>

          <IconButton
            color="error"
            onClick={() => onDelete(task._id)}
          >
            <DeleteIcon />
          </IconButton>

        </Box>

      </CardContent>
    </Card>
  );
}

export default TaskCard;