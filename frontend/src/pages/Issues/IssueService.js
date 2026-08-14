import api from "../../services/api";

export const getIssues = async () => {
  const response = await api.get("/issues");

  return response.data;
};