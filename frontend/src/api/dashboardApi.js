import API from "./axios";

export const getDashboardData = async () => {
  const { data } = await API.get("/dashboard");
  return data;
};