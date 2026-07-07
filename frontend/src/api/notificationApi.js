import API from "./axios";

/*
====================================
Get Notifications
====================================
*/

export const getNotifications = async () => {

  const { data } = await API.get(
    "/notifications"
  );

  return data;

};

/*
====================================
Mark Notification As Read
====================================
*/

export const markAsRead = async (
  id
) => {

  const { data } = await API.put(
    `/notifications/${id}/read`
  );

  return data;

};