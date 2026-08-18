import api from "../../services/api";

export const getBooks = async (
  search = "",
  page = 1
) => {
  const response = await api.get(
    "/books",
    {
      params: {
        search,
        page,
      },
    }
  );

  return response.data;
};

export const createBook =
  async (data) => {
    const response =
      await api.post(
        "/books",
        data
      );

    return response.data;
  };

export const issueBook =
  async (data) => {
    const response =
      await api.post(
        "/issues",
        data
      );

    return response.data;
  };

export const reserveBook =
  async (bookId) => {
    const response =
      await api.post(
        "/reservations",
        {
          bookId,
        }
      );

    return response.data;
  };

export const updateBook =
  async (id, data) => {
    const response =
      await api.put(
        `/books/${id}`,
        data
      );

    return response.data;
  };

export const deleteBook =
  async (id) => {
    const response =
      await api.delete(
        `/books/${id}`
      );

    return response.data;
  };