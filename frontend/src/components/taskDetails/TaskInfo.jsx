import {
  Typography,
  Divider,
  Stack,
  Chip,
} from "@mui/material";

import FolderIcon from "@mui/icons-material/Folder";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import PersonIcon from "@mui/icons-material/Person";
import FlagIcon from "@mui/icons-material/Flag";

function TaskInfo({ task }) {
  return (
    <>
      <Typography
        variant="h5"
        fontWeight="bold"
      >
        {task.title}
      </Typography>

      <Typography
        color="text.secondary"
        mt={2}
      >
        {task.description || "No Description"}
      </Typography>

      <Divider sx={{ my: 3 }} />

      <Stack spacing={2}>

        <Stack
          direction="row"
          spacing={2}
          alignItems="center"
        >
          <FolderIcon />

          <Typography>
            <b>Project :</b>{" "}
            {task.project?.title || "No Project"}
          </Typography>

        </Stack>

        <Stack
          direction="row"
          spacing={2}
          alignItems="center"
        >
          <FlagIcon />

          <Typography>
            <b>Priority :</b>
          </Typography>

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
          spacing={2}
          alignItems="center"
        >
          <PersonIcon />

          <Typography>
            <b>Assigned :</b>{" "}
            {task.assignedTo?.name || "Unassigned"}
          </Typography>

        </Stack>

        <Stack
          direction="row"
          spacing={2}
          alignItems="center"
        >
          <CalendarMonthIcon />

          <Typography>
            <b>Due Date :</b>{" "}
            {task.dueDate
              ? new Date(task.dueDate).toLocaleDateString()
              : "--"}
          </Typography>

        </Stack>

      </Stack>
    </>
  );
}

export default TaskInfo;