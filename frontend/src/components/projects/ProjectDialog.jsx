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
import { updateProject } from "../../api/projectApi";

function ProjectDialog({
  open,
  onClose,
  onCreate,
  project,
  loadProjects,
}) {

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    status: "Planning",
    priority: "Medium",
    dueDate: "",
  });

  useEffect(() => {

    if (project) {

      setFormData({
        title: project.title || "",
        description: project.description || "",
        status: project.status || "Planning",
        priority: project.priority || "Medium",
        dueDate: project.dueDate
          ? project.dueDate.substring(0, 10)
          : "",
      });

    } else {

      setFormData({
        title: "",
        description: "",
        status: "Planning",
        priority: "Medium",
        dueDate: "",
      });

    }

  }, [project, open]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async () => {

    try {

      if (project) {

        await updateProject(project._id, formData);

        toast.success("Project Updated Successfully");

        loadProjects();

        onClose();

      } else {

        await onCreate(formData);

      }

    } catch (err) {

      console.log(err);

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
        {project ? "Edit Project" : "Create Project"}
      </DialogTitle>

      <DialogContent>

        <TextField
          fullWidth
          margin="normal"
          label="Project Title"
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
          label="Status"
          name="status"
          value={formData.status}
          onChange={handleChange}
        >
          <MenuItem value="Planning">Planning</MenuItem>
          <MenuItem value="In Progress">In Progress</MenuItem>
          <MenuItem value="Completed">Completed</MenuItem>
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
          {project ? "Update" : "Create"}
        </Button>

      </DialogActions>

    </Dialog>
  );
}

export default ProjectDialog;