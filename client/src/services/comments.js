import api from "./api";

export const getComments = async (postId) => {
  const response = await api.get(`/comments/${postId}`);
  return response.data;
};

export const createComment = async (
  postId,
  text,
  token
) => {
  const response = await api.post(
    `/comments/${postId}`,
    { text },
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  return response.data;
};