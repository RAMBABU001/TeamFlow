import { useRef, useState } from "react";
import {
  Box,
  Button,
  Typography,
  LinearProgress,
} from "@mui/material";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import { toast } from "react-hot-toast";

import { uploadAttachment } from "../../api/attachmentApi";

function AttachmentUploader({
  taskId,
  loadAttachments,
}) {
  const inputRef = useRef();

  const [uploading, setUploading] = useState(false);

  const handleFile = async (file) => {
    if (!file) return;

    const formData = new FormData();

    formData.append("file", file);
    formData.append("taskId", taskId);

    try {
      setUploading(true);

      await uploadAttachment(formData);

      toast.success("Attachment Uploaded");

      loadAttachments();

    } catch (err) {

      console.log(err);

      toast.error(
        err.response?.data?.message ||
        "Upload Failed"
      );

    } finally {

      setUploading(false);

    }
  };

  return (
    <Box
      sx={{
        border: "2px dashed #3b82f6",
        borderRadius: 3,
        p: 4,
        textAlign: "center",
        bgcolor: "background.paper",
      }}
      onDragOver={(e) => e.preventDefault()}
      onDrop={(e) => {
        e.preventDefault();
        handleFile(e.dataTransfer.files[0]);
      }}
    >
      <CloudUploadIcon
        sx={{
          fontSize: 60,
          color: "#3b82f6",
        }}
      />

      <Typography
        variant="h6"
        mt={2}
      >
        Drag & Drop Files Here
      </Typography>

      <Typography
        variant="body2"
        color="text.secondary"
        mb={3}
      >
        JPG, PNG, PDF, DOCX (Max 20MB)
      </Typography>

      <input
        hidden
        ref={inputRef}
        type="file"
        onChange={(e) =>
          handleFile(e.target.files[0])
        }
      />

      <Button
        variant="contained"
        onClick={() =>
          inputRef.current.click()
        }
      >
        Browse Files
      </Button>

      {uploading && (
        <Box mt={3}>
          <LinearProgress />
        </Box>
      )}
    </Box>
  );
}

export default AttachmentUploader;