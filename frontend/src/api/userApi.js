import API from "./axios";

export const getUsers = async () => {

  const { data } = await API.get(
    "/users"
  );

  return data;

};