import API from "./axios";

/*
====================================
Create RCA
====================================
*/

export const createRCA = async (rcaData) => {

  const { data } = await API.post(
    "/rca",
    rcaData
  );

  return data;

};

/*
====================================
Get Task RCA
====================================
*/

export const getTaskRCA = async (taskId) => {

  const { data } = await API.get(
    `/rca/task/${taskId}`
  );

  return data;

};

/*
====================================
Update RCA
====================================
*/

export const updateRCA = async (
  id,
  rcaData
) => {

  const { data } = await API.put(
    `/rca/${id}`,
    rcaData
  );

  return data;

};

/*
====================================
Review RCA
====================================
*/

export const reviewRCA = async (
  id,
  reviewData
) => {

  const { data } = await API.put(
    `/rca/review/${id}`,
    reviewData
  );

  return data;

};

/*
====================================
Delete RCA
====================================
*/

export const deleteRCA = async (id) => {

  const { data } = await API.delete(
    `/rca/${id}`
  );

  return data;

};