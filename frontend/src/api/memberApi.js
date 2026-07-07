import API from "./axios";

export const getMembers = async () => {
  const { data } = await API.get("/members");
  return data;
};

export const createMember = async (member) => {
  const { data } = await API.post("/members", member);
  return data;
};

export const updateMember = async (id, member) => {
  const { data } = await API.put(`/members/${id}`, member);
  return data;
};

export const deleteMember = async (id) => {
  const { data } = await API.delete(`/members/${id}`);
  return data;
};