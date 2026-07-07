import API from "./axios";

/*
====================================
Get My Profile
====================================
*/

export const getProfile = async () => {

  const { data } = await API.get(
    "/profile"
  );

  return data;

};

/*
====================================
Update Profile
====================================
*/

export const updateProfile = async (
  profileData
) => {

  const { data } = await API.put(
    "/profile",
    profileData
  );

  return data;

};

/*
====================================
Change Password
====================================
*/

export const changePassword = async (
  passwordData
) => {

  const { data } = await API.put(
    "/profile/password",
    passwordData
  );

  return data;

};

/*
====================================
Upload Profile Photo
====================================
*/

export const uploadProfilePhoto = async (
  formData
) => {

  const { data } = await API.put(
    "/profile/photo",
    formData,
    {
      headers: {
        "Content-Type":
          "multipart/form-data",
      },
    }
  );

  return data;

};