import API from "./axios";

/*
====================================
Get Task Activities
====================================
*/

export const getActivities = async (
  taskId
) => {

  const { data } = await API.get(
    `/activity/task/${taskId}`
  );

  return data;

};

/*
====================================
Delete Activity
====================================
*/

export const deleteActivity = async (
  id
) => {

  const { data } = await API.delete(
    `/activity/${id}`
  );

  return data;

};