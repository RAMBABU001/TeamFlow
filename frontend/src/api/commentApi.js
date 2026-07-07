import API from "./axios";

/*
====================================
Add Comment
====================================
*/
export const createComment = async (commentData) => {
  const { data } = await API.post(
    "/comments",
    commentData
  );

  return data;
};

/*
====================================
Get Task Comments
====================================
*/
export const getComments = async (taskId) => {
  const { data } = await API.get(
    `/comments/task/${taskId}`
  );

  return data;
};

/*
====================================
Update Comment
====================================
*/
export const updateComment = async (
  id,
  comment
) => {
  const { data } = await API.put(
    `/comments/${id}`,
    {
      comment,
    }
  );

  return data;
};

/*
====================================
Delete Comment
====================================
*/
export const deleteComment = async (id) => {
  const { data } = await API.delete(
    `/comments/${id}`
  );

  return data;
};