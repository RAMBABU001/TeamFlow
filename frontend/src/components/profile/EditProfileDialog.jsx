import { useEffect, useState } from "react";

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
  updateProfile,
} from "../../api/profileApi";

function EditProfileDialog({
  open,
  onClose,
  user,
  loadProfile,
}) {

  const [form, setForm] = useState({
    name: "",
    email: "",
  });

  useEffect(() => {

    if (user) {

      setForm({
        name: user.name,
        email: user.email,
      });

    }

  }, [user]);

  const handleChange = (e) => {

    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });

  };

  const handleSave = async () => {

    try {

      await updateProfile(form);

      toast.success(
        "Profile Updated Successfully"
      );

      loadProfile();

      onClose();

    } catch (err) {

      console.log(err);

      toast.error(
        err.response?.data?.message ||
        "Update Failed"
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
        Edit Profile
      </DialogTitle>

      <DialogContent>

        <Stack
          spacing={2}
          mt={1}
        >

          <TextField
            label="Name"
            name="name"
            value={form.name}
            onChange={handleChange}
            fullWidth
          />

          <TextField
            label="Email"
            name="email"
            value={form.email}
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
          Save
        </Button>

      </DialogActions>

    </Dialog>

  );

}

export default EditProfileDialog;