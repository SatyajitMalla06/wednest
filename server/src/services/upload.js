import api from "./api";

export const uploadImage = async (image) => {
  const formData = new FormData();

  formData.append("image", image);

  const token = localStorage.getItem("token");

  const response = await api.post(
    "/upload",
    formData,
    {
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "multipart/form-data",
      },
    }
  );

  return response.data;
};