import {
  Card,
  CardContent,
  Avatar,
  Typography,
  Stack,
  Button,
  Divider,
} from "@mui/material";

import EditIcon from "@mui/icons-material/Edit";
import LockIcon from "@mui/icons-material/Lock";
import PhotoCameraIcon from "@mui/icons-material/PhotoCamera";

function ProfileCard({
  user,
  onEdit,
  onPassword,
  onPhoto,
}) {

  return (

    <Card
      sx={{
        maxWidth: 500,
        mx: "auto",
        mt: 4,
        bgcolor: "background.paper",
        color: "text.primary",
        borderRadius: 4,
        borderColor: "divider",
      }}
    >

      <CardContent>

        <Stack
          spacing={2}
          alignItems="center"
        >

          <Avatar
            src={user?.profileImage}
            sx={{
              width: 120,
              height: 120,
              bgcolor: "primary.main",
              fontSize: 45,
            }}
          >
            {!user?.profileImage &&
              user?.name?.charAt(0).toUpperCase()}
          </Avatar>

          <Typography
            variant="h5"
            fontWeight="bold"
          >
            {user?.name}
          </Typography>

          <Typography color="text.secondary">
            {user?.email}
          </Typography>

          <Typography color="#00bfff">
            {user?.role}
          </Typography>

          <Typography
            variant="body2"
            color="text.secondary"
          >
            Joined :
            {" "}
            {user?.createdAt
              ? new Date(
                  user.createdAt
                ).toLocaleDateString()
              : "--"}
          </Typography>

        </Stack>

        <Divider
          sx={{
            my: 3,
            borderColor: "divider",
          }}
        />

        <Stack spacing={2}>

          <Button
            fullWidth
            variant="contained"
            startIcon={<EditIcon />}
            onClick={onEdit}
          >
            Edit Profile
          </Button>

          <Button
            fullWidth
            color="warning"
            variant="contained"
            startIcon={<LockIcon />}
            onClick={onPassword}
          >
            Change Password
          </Button>

          <Button
            fullWidth
            color="success"
            variant="contained"
            startIcon={<PhotoCameraIcon />}
            onClick={onPhoto}
          >
            Upload Photo
          </Button>

        </Stack>

      </CardContent>

    </Card>

  );

}

export default ProfileCard;