import { useState } from "react";
import {
  Box,
  TextField,
  Button,
  CircularProgress,
} from "@mui/material";
import SendIcon from "@mui/icons-material/Send";
import { toast } from "react-hot-toast";

import { createComment } from "../../api/commentApi";

function CommentBox({
  taskId,
  loadComments,
}) {
  const [comment, setComment] = useState("");

  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {

    if (!comment.trim()) {
      return toast.error("Please enter a comment");
    }

    try {

      setLoading(true);

      await createComment({
        taskId,
        comment,
      });

      toast.success("Comment Added");

      setComment("");

      loadComments();

    } catch (err) {

      console.log(err);

      toast.error(
        err.response?.data?.message ||
        "Failed to add comment"
      );

    } finally {

      setLoading(false);

    }

  };

  return (

    <Box
      sx={{
        mb: 3,
      }}
    >

      <TextField
        fullWidth
        multiline
        minRows={3}
        placeholder="Write a comment..."
        value={comment}
        onChange={(e) =>
          setComment(e.target.value)
        }
        sx={{
          mb: 2,
        }}
      />

      <Button
        variant="contained"
        endIcon={
          loading ? (
            <CircularProgress
              size={18}
              color="inherit"
            />
          ) : (
            <SendIcon />
          )
        }
        disabled={loading}
        onClick={handleSubmit}
      >
        {loading ? "Posting..." : "Post Comment"}
      </Button>

    </Box>

  );

}

export default CommentBox;