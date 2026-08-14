import api from "../../services/api";

export const getIssues = async () => {
  const response = await api.get("/issues/my");

  return response.data;
};

export const returnBook = async (issueId) => {
  const response = await api.put(
    `/issues/${issueId}/return`
  );

  return response.data;
};