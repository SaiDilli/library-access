import api from "../../services/api";

export const getProfile = async (
  userId
) => {
  const response = await api.get(
    `/users/${userId}`
  );

  return response.data;
};

export const updateProfile =
  async (userId, data) => {
    const response =
      await api.put(
        `/users/${userId}`,
        data
      );

    return response.data;
  };