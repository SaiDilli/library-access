import api from "../../services/api";

export const getBooks = async (search = "") => {
  const response = await api.get("/books", {
    params: {
      search,
    },
  });

  return response.data;
};

export const createBook = async (data) => {
  const response = await api.post("/books", data);

  return response.data;
};