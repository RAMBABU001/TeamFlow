import { useEffect, useState } from "react";

import {
  Box,
  CircularProgress,
} from "@mui/material";

import { toast } from "react-hot-toast";

import {
  getProfile,
} from "../api/profileApi";

import ProfileCard from "../components/profile/ProfileCard";
import EditProfileDialog from "../components/profile/EditProfileDialog";
import ChangePasswordDialog from "../components/profile/ChangePasswordDialog";
import ProfileAvatarUpload from "../components/profile/ProfileAvatarUpload";

function Profile() {

  const [user, setUser] = useState(null);

  const [loading, setLoading] =
    useState(true);

  const [editOpen, setEditOpen] =
    useState(false);

  const [passwordOpen, setPasswordOpen] =
    useState(false);

  const [photoOpen, setPhotoOpen] =
    useState(false);

  useEffect(() => {

    loadProfile();

  }, []);

  const loadProfile = async () => {

    try {

      setLoading(true);

      const data =
        await getProfile();

      setUser(data.user);

    } catch (err) {

      console.log(err);

      toast.error(
        "Failed to load profile"
      );

    } finally {

      setLoading(false);

    }

  };

  if (loading) {

    return (

      <Box
        display="flex"
        justifyContent="center"
        mt={10}
      >
        <CircularProgress />
      </Box>

    );

  }

  return (

    <>

      <ProfileCard
        user={user}
        onEdit={() =>
          setEditOpen(true)
        }
        onPassword={() =>
          setPasswordOpen(true)
        }
        onPhoto={() =>
          setPhotoOpen(true)
        }
      />

      <EditProfileDialog
        open={editOpen}
        onClose={() =>
          setEditOpen(false)
        }
        user={user}
        loadProfile={loadProfile}
      />

      <ChangePasswordDialog
        open={passwordOpen}
        onClose={() =>
          setPasswordOpen(false)
        }
      />

      <ProfileAvatarUpload
        open={photoOpen}
        onClose={() =>
          setPhotoOpen(false)
        }
        user={user}
        loadProfile={loadProfile}
      />

    </>

  );

}

export default Profile;