import API from "./axios";

export const getCalendarTasks = async () => {
  const { data } = await API.get("/tasks");
  return data;
};