import API from "./axios";

export const getTheme = async () => {

  const { data } = await API.get(
    "/users/theme"
  );

  return data;

};

export const updateTheme = async (
  theme
) => {

  const { data } = await API.put(
    "/users/theme",
    {
      theme,
    }
  );

  return data;

};