import API from "./axios";

/*
====================================
Global Search
====================================
*/

export const globalSearch = async (query) => {

  const { data } = await API.get(
    `/search?q=${encodeURIComponent(query)}`
  );

  return data;

};