import { useEffect, useState } from "react";
import {
  Box,
  Typography,
} from "@mui/material";
import { toast } from "react-hot-toast";

import AttachmentUploader from "./AttachmentUploader";
import AttachmentCard from "./AttachmentCard";

import {
  getAttachments,
  deleteAttachment,
} from "../../api/attachmentApi";

function AttachmentList({ taskId }) {
  const [attachments, setAttachments] = useState([]);

  useEffect(() => {
    loadAttachments();
  }, [taskId]);

  const loadAttachments = async () => {
    try {
      const data = await getAttachments(taskId);

      setAttachments(data.attachments || []);
    } catch (err) {
      console.log(err);
      toast.error("Failed to load attachments");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this attachment?")) {
      return;
    }

    try {
      await deleteAttachment(id);

      toast.success("Attachment Deleted");

      loadAttachments();

    } catch (err) {
      console.log(err);

      toast.error(
        err.response?.data?.message ||
        "Delete Failed"
      );
    }
  };

  return (
    <Box>

      <AttachmentUploader
        taskId={taskId}
        loadAttachments={loadAttachments}
      />

      <Box mt={4}>

        {attachments.length > 0 ? (

          attachments.map((attachment) => (

            <AttachmentCard
              key={attachment._id}
              attachment={attachment}
              onDelete={handleDelete}
            />

          ))

        ) : (

          <Typography
            textAlign="center"
            color="text.secondary"
          >
            No Attachments Found
          </Typography>

        )}

      </Box>

    </Box>
  );
}

export default AttachmentList;