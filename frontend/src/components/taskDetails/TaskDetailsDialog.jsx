import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Typography,
  Grid,
  Divider,
  Box,
} from "@mui/material";

import AttachmentList from "../attachments/AttachmentList";
import TaskInfo from "./TaskInfo";
import CommentList from "../comments/CommentList";
import ActivityTimeline from "../activity/ActivityTimeline";
import RCAList from "../rca/RCAList";

function TaskDetailsDialog({
  open,
  onClose,
  task,
}) {
  if (!task) return null;

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="lg"
      fullWidth
    >
      <DialogTitle
        sx={{
          bgcolor: "background.paper",
          color: "text.primary",
          fontWeight: "bold",
        }}
      >
        Task Details
      </DialogTitle>

      <DialogContent
        sx={{
          bgcolor: "background.default",
          color: "#fff",
        }}
      >
        <Grid
          container
          spacing={4}
          mt={1}
        >
          {/* LEFT SIDE */}
          <Grid
            item
            xs={12}
            md={6}
          >
            <TaskInfo task={task} />
          </Grid>

          {/* RIGHT SIDE */}
         <Grid
  item
  xs={12}
  md={6}
>

  <Typography
    variant="h6"
    fontWeight="bold"
    mb={2}
  >
     Attachments
  </Typography>

  <AttachmentList
    taskId={task._id}
  />

  <Divider sx={{ my: 4 }} />

  <Typography
    variant="h6"
    fontWeight="bold"
    mb={2}
  >
     Comments
  </Typography>

  <CommentList
    taskId={task._id}
  />

  <Divider sx={{ my: 4 }} />

  <ActivityTimeline
    taskId={task._id}
  />

  <Divider sx={{ my: 4 }} />

<RCAList
  taskId={task._id}
/>

</Grid>
        </Grid>
      </DialogContent>

      <DialogActions
        sx={{
          bgcolor: "background.paper",
        }}
      >
        <Button
          variant="contained"
          onClick={onClose}
        >
          Close
        </Button>
      </DialogActions>
    </Dialog>
  );
}

export default TaskDetailsDialog;