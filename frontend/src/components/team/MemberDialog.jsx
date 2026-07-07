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

function MemberDialog({
  open,
  onClose,
  onSave,
  member,
}) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    role: "Developer",
  });

  useEffect(() => {
    if (member) {
      setFormData({
        name: member.name,
        email: member.email,
        role: member.role,
      });
    } else {
      setFormData({
        name: "",
        email: "",
        role: "Developer",
      });
    }
  }, [member, open]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = () => {

    if (!formData.name.trim()) {
      alert("Name is required");
      return;
    }

    if (!formData.email.trim()) {
      alert("Email is required");
      return;
    }

    onSave(formData);
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      fullWidth
      maxWidth="sm"
    >
      <DialogTitle>
        {member ? "Edit Member" : "Add Member"}
      </DialogTitle>

      <DialogContent>

        <TextField
          fullWidth
          margin="normal"
          label="Member Name"
          name="name"
          value={formData.name}
          onChange={handleChange}
        />

        <TextField
          fullWidth
          margin="normal"
          label="Email"
          name="email"
          value={formData.email}
          onChange={handleChange}
        />

        <TextField
          select
          fullWidth
          margin="normal"
          label="Role"
          name="role"
          value={formData.role}
          onChange={handleChange}
        >
          <MenuItem value="Admin">
            Admin
          </MenuItem>

          <MenuItem value="Project Manager">
            Project Manager
          </MenuItem>

          <MenuItem value="Developer">
            Developer
          </MenuItem>

          <MenuItem value="Tester">
            Tester
          </MenuItem>

          <MenuItem value="UI/UX Designer">
            UI/UX Designer
          </MenuItem>
        </TextField>

      </DialogContent>

      <DialogActions>

        <Button onClick={onClose}>
          Cancel
        </Button>

        <Button
          variant="contained"
          onClick={handleSubmit}
        >
          {member ? "Update" : "Add"}
        </Button>

      </DialogActions>

    </Dialog>
  );
}

export default MemberDialog;