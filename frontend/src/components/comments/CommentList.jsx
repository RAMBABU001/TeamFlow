import { useEffect, useState } from "react";
import { Typography } from "@mui/material";
import { toast } from "react-hot-toast";

import CommentBox from "./CommentBox";
import CommentCard from "./CommentCard";

import {
  getComments,
  updateComment,
  deleteComment,
} from "../../api/commentApi";

import { useAuth } from "../../context/AuthContext";

function CommentList({ taskId }) {
  const { user } = useAuth();

  const [comments, setComments] = useState([]);

  useEffect(() => {
    if (taskId) {
      loadComments();
    }
  }, [taskId]);

  const loadComments = async () => {
    try {

      const data = await getComments(taskId);

      setComments(data.comments || []);

    } catch (err) {

      console.log(err);

      toast.error("Failed to load comments");

    }
  };

  const handleDelete = async (id) => {

    if (!window.confirm("Delete this comment?"))
      return;

    try {

      await deleteComment(id);

      toast.success("Comment Deleted");

      loadComments();

    } catch (err) {

      console.log(err);

      toast.error(
        err.response?.data?.message ||
          "Delete Failed"
      );

    }

  };

  const handleEdit = async (comment) => {

    const updated = window.prompt(
      "Edit Comment",
      comment.comment
    );

    if (!updated) return;

    try {

      await updateComment(
        comment._id,
        updated
      );

      toast.success("Comment Updated");

      loadComments();

    } catch (err) {

      console.log(err);

      toast.error(
        err.response?.data?.message ||
          "Update Failed"
      );

    }

  };

  return (
    <>

      <CommentBox
        taskId={taskId}
        loadComments={loadComments}
      />

      {comments.length > 0 ? (

        comments.map((comment) => (

          <CommentCard
            key={comment._id}
            comment={comment}
            currentUser={user}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />

        ))

      ) : (

        <Typography
          color="text.secondary"
        >
          No Comments Yet
        </Typography>

      )}

    </>
  );
}

export default CommentList;