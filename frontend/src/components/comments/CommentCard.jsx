import {
  Card,
  CardContent,
  Typography,
  Stack,
  Avatar,
  IconButton,
} from "@mui/material";

import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";

function CommentCard({
  comment,
  currentUser,
  onEdit,
  onDelete,
}) {
  const isOwner =
    currentUser?._id === comment.user?._id;

  const isAdmin =
    currentUser?.role === "Admin";

  return (
    <Card
      sx={{
        mb: 2,
        bgcolor: "background.paper",
        color: "#fff",
        borderRadius: 3,
        borderColor: "divider",
      }}
    >
      <CardContent>

        <Stack
          direction="row"
          justifyContent="space-between"
          alignItems="center"
        >

          <Stack
            direction="row"
            spacing={2}
            alignItems="center"
          >

            <Avatar
              sx={{
                bgcolor: "primary.main",
              }}
            >
              {comment.user?.name
                ?.charAt(0)
                ?.toUpperCase()}
            </Avatar>

            <Stack>

              <Typography
                fontWeight="bold"
              >
                {comment.user?.name}
              </Typography>

              <Typography
                variant="caption"
                color="text.secondary"
              >
                {new Date(
                  comment.createdAt
                ).toLocaleString()}

                {comment.isEdited &&
                  " • Edited"}
              </Typography>

            </Stack>

          </Stack>

          {(isOwner || isAdmin) && (

            <Stack direction="row">

              {isOwner && (

                <IconButton
                  color="primary"
                  onClick={() =>
                    onEdit(comment)
                  }
                >
                  <EditIcon />
                </IconButton>

              )}

              <IconButton
                color="error"
                onClick={() =>
                  onDelete(comment._id)
                }
              >
                <DeleteIcon />
              </IconButton>

            </Stack>

          )}

        </Stack>

        <Typography
          mt={2}
        >
          {comment.comment}
        </Typography>

      </CardContent>
    </Card>
  );
}

export default CommentCard;