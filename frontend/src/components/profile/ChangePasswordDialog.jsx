import { useState } from "react";

import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  Stack,
} from "@mui/material";

import { toast } from "react-hot-toast";

import {
  changePassword,
} from "../../api/profileApi";

function ChangePasswordDialog({
  open,
  onClose,
}) {

  const [form, setForm] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {

    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });

  };

  const handleSave = async () => {

    if (
      form.newPassword !==
      form.confirmPassword
    ) {

      return toast.error(
        "Passwords do not match"
      );

    }

    if (
      form.newPassword.length < 6
    ) {

      return toast.error(
        "Password must be at least 6 characters"
      );

    }

    try {

      await changePassword({
        currentPassword:
          form.currentPassword,
        newPassword:
          form.newPassword,
      });

      toast.success(
        "Password Changed Successfully"
      );

      setForm({
        currentPassword: "",
        newPassword: "",
        confirmPassword: "",
      });

      onClose();

    } catch (err) {

      console.log(err);

      toast.error(
        err.response?.data?.message ||
        "Password Change Failed"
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
        Change Password
      </DialogTitle>

      <DialogContent>

        <Stack
          spacing={2}
          mt={1}
        >

          <TextField
            label="Current Password"
            type="password"
            name="currentPassword"
            value={form.currentPassword}
            onChange={handleChange}
            fullWidth
          />

          <TextField
            label="New Password"
            type="password"
            name="newPassword"
            value={form.newPassword}
            onChange={handleChange}
            fullWidth
          />

          <TextField
            label="Confirm Password"
            type="password"
            name="confirmPassword"
            value={form.confirmPassword}
            onChange={handleChange}
            fullWidth
          />

        </Stack>

      </DialogContent>

      <DialogActions>

        <Button
          onClick={onClose}
        >
          Cancel
        </Button>

        <Button
          variant="contained"
          onClick={handleSave}
        >
          Change
        </Button>

      </DialogActions>

    </Dialog>

  );

}

export default ChangePasswordDialog;