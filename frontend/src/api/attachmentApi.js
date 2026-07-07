import API from "./axios";

/*
==============================
Upload Attachment
==============================
*/
export const uploadAttachment = async (formData) => {
  const { data } = await API.post(
    "/attachments",
    formData,
    {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    }
  );

  return data;
};

/*
==============================
Get Task Attachments
==============================
*/
export const getAttachments = async (taskId) => {
  const { data } = await API.get(
    `/attachments/task/${taskId}`
  );

  return data;
};

/*
==============================
Delete Attachment
==============================
*/
export const deleteAttachment = async (id) => {
  const { data } = await API.delete(
    `/attachments/${id}`
  );

  return data;
};