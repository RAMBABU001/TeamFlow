import {
  Card,
  CardContent,
  Typography,
  Stack,
  IconButton,
  Chip,
  Link,
  Avatar,
} from "@mui/material";

import DeleteIcon from "@mui/icons-material/Delete";
import DownloadIcon from "@mui/icons-material/Download";
import OpenInNewIcon from "@mui/icons-material/OpenInNew";
import ImageIcon from "@mui/icons-material/Image";
import PictureAsPdfIcon from "@mui/icons-material/PictureAsPdf";
import DescriptionIcon from "@mui/icons-material/Description";
import InsertDriveFileIcon from "@mui/icons-material/InsertDriveFile";

function AttachmentCard({ attachment, onDelete }) {

  const getIcon = () => {
    if (attachment.fileType?.includes("image")) {
      return <ImageIcon color="success" />;
    }

    if (attachment.fileType?.includes("pdf")) {
      return <PictureAsPdfIcon color="error" />;
    }

    if (
      attachment.fileType?.includes("word") ||
      attachment.fileType?.includes("document")
    ) {
      return <DescriptionIcon color="primary" />;
    }

    return <InsertDriveFileIcon />;
  };

  return (
    <Card
      sx={{
        bgcolor: "background.paper",
        color: "text.primary",
        borderRadius: 3,
        mb: 2,
        border: "1px solid",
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
            {attachment.fileType?.includes("image") ? (
              <Avatar
                src={attachment.fileUrl}
                variant="rounded"
                sx={{
                  width: 60,
                  height: 60,
                }}
              />
            ) : (
              getIcon()
            )}

            <Stack spacing={0.5}>
              <Typography fontWeight="bold">
                {attachment.fileName}
              </Typography>

              <Typography
                variant="caption"
                color="text.secondary"
              >
                {(attachment.fileSize / 1024).toFixed(2)} KB
              </Typography>

              <Typography
                variant="caption"
                color="text.secondary"
              >
                Uploaded by {attachment.uploadedBy?.name}
              </Typography>
            </Stack>
          </Stack>

          <Stack
            direction="row"
            spacing={1}
            alignItems="center"
          >
            <Chip
              label={attachment.fileType?.split("/")[1] || "File"}
              size="small"
            />

            <IconButton
              component={Link}
              href={attachment.fileUrl}
              target="_blank"
              color="primary"
            >
              <OpenInNewIcon />
            </IconButton>

            <IconButton
              component={Link}
              href={attachment.fileUrl}
              download
              color="success"
            >
              <DownloadIcon />
            </IconButton>

            <IconButton
              color="error"
              onClick={() => onDelete(attachment._id)}
            >
              <DeleteIcon />
            </IconButton>
          </Stack>
        </Stack>
      </CardContent>
    </Card>
  );
}

export default AttachmentCard;