import { useRef, useState } from "react";

import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Avatar,
  Stack,
  CircularProgress,
} from "@mui/material";

import { toast } from "react-hot-toast";

import { uploadProfilePhoto } from "../../api/profileApi";

function ProfileAvatarUpload({
  open,
  onClose,
  user,
  loadProfile,
}) {

  const fileInput = useRef();

  const [preview, setPreview] = useState(
    user?.profileImage || ""
  );

  const [file, setFile] = useState(null);

  const [loading, setLoading] =
    useState(false);

  const handleFile = (e) => {

    const selected =
      e.target.files[0];

    if (!selected) return;

    setFile(selected);

    setPreview(
      URL.createObjectURL(selected)
    );

  };

  const handleUpload = async () => {

    if (!file) {

      return toast.error(
        "Select an image"
      );

    }

    try {

      setLoading(true);

      const formData =
        new FormData();

      formData.append(
        "photo",
        file
      );

      await uploadProfilePhoto(
        formData
      );

      toast.success(
        "Profile Photo Updated"
      );

      loadProfile();

      onClose();

    } catch (err) {

      console.log(err);

      toast.error(
        err.response?.data?.message ||
        "Upload Failed"
      );

    } finally {

      setLoading(false);

    }

  };

  return (

    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="xs"
      fullWidth
    >

      <DialogTitle>

        Upload Profile Photo

      </DialogTitle>

      <DialogContent>

        <Stack
          spacing={3}
          alignItems="center"
          mt={2}
        >

          <Avatar
            src={preview}
            sx={{
              width: 130,
              height: 130,
            }}
          />

          <input
            hidden
            type="file"
            accept="image/*"
            ref={fileInput}
            onChange={handleFile}
          />

          <Button
            variant="outlined"
            onClick={() =>
              fileInput.current.click()
            }
          >
            Choose Image
          </Button>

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
          onClick={handleUpload}
          disabled={loading}
        >

          {loading ? (

            <CircularProgress
              size={20}
              color="inherit"
            />

          ) : (

            "Upload"

          )}

        </Button>

      </DialogActions>

    </Dialog>

  );

}

export default ProfileAvatarUpload;