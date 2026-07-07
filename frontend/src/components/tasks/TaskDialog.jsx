import { useState, useEffect } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  MenuItem,
} from "@mui/material";
import { toast } from "react-hot-toast";
import { getProjects } from "../../api/projectApi";
import { updateTask } from "../../api/taskApi";

function TaskDialog({
  open,
  onClose,
  onCreate,
  task,
  loadTasks,
}) {
  const [projects, setProjects] = useState([]);

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    project: "",
    status: "Todo",
    priority: "Medium",
    dueDate: "",
  });

  useEffect(() => {
    loadProjectsList();
  }, []);

  useEffect(() => {
    if (task) {
      setFormData({
        title: task.title || "",
        description: task.description || "",
        project: task.project?._id || task.project || "",
        status: task.status || "Todo",
        priority: task.priority || "Medium",
        dueDate: task.dueDate
          ? task.dueDate.substring(0, 10)
          : "",
      });
    } else {
      setFormData({
        title: "",
        description: "",
        project: "",
        status: "Todo",
        priority: "Medium",
        dueDate: "",
      });
    }
  }, [task, open]);

  const loadProjectsList = async () => {
    try {
      const data = await getProjects();
      setProjects(data.projects || []);
    } catch (err) {
      console.log(err);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async () => {
    try {
      if (task) {
        await updateTask(task._id, formData);

        toast.success("Task Updated");

        loadTasks();

        onClose();
      } else {
        await onCreate(formData);
      }
    } catch (err) {
      toast.error(
        err.response?.data?.message || "Something went wrong"
      );
    }
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      fullWidth
      maxWidth="sm"
    >
      <DialogTitle>
        {task ? "Edit Task" : "Create Task"}
      </DialogTitle>

      <DialogContent>

        <TextField
          fullWidth
          margin="normal"
          label="Task Title"
          name="title"
          value={formData.title}
          onChange={handleChange}
        />

        <TextField
          fullWidth
          multiline
          rows={3}
          margin="normal"
          label="Description"
          name="description"
          value={formData.description}
          onChange={handleChange}
        />

        <TextField
          select
          fullWidth
          margin="normal"
          label="Project"
          name="project"
          value={formData.project}
          onChange={handleChange}
        >
          {projects.map((project) => (
            <MenuItem
              key={project._id}
              value={project._id}
            >
              {project.title}
            </MenuItem>
          ))}
        </TextField>

        <TextField
          select
          fullWidth
          margin="normal"
          label="Status"
          name="status"
          value={formData.status}
          onChange={handleChange}
        >
          <MenuItem value="Todo">Todo</MenuItem>
          <MenuItem value="In Progress">
            In Progress
          </MenuItem>
          <MenuItem value="Review">
            Review
          </MenuItem>
          <MenuItem value="Done">
            Done
          </MenuItem>
        </TextField>

        <TextField
          select
          fullWidth
          margin="normal"
          label="Priority"
          name="priority"
          value={formData.priority}
          onChange={handleChange}
        >
          <MenuItem value="Low">Low</MenuItem>
          <MenuItem value="Medium">Medium</MenuItem>
          <MenuItem value="High">High</MenuItem>
        </TextField>

        <TextField
          fullWidth
          margin="normal"
          type="date"
          name="dueDate"
          value={formData.dueDate}
          onChange={handleChange}
          InputLabelProps={{ shrink: true }}
        />

      </DialogContent>

      <DialogActions>

        <Button onClick={onClose}>
          Cancel
        </Button>

        <Button
          variant="contained"
          onClick={handleSubmit}
        >
          {task ? "Update" : "Create"}
        </Button>

      </DialogActions>

    </Dialog>
  );
}

export default TaskDialog;