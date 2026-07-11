import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createPost, uploadImage } from "../services/posts";

export default function CreatePost() {
  const navigate = useNavigate();

  const [caption, setCaption] = useState("");
  const [location, setLocation] = useState("");
  const [weddingType, setWeddingType] = useState("Reception");
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState("");

  const handleImageChange = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    setImage(file);
    setPreview(URL.createObjectURL(file));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const token = localStorage.getItem("token");

      if (!token) {
        alert("Please login first.");
        return;
      }

      let imageUrl = "";

      if (image) {
        const upload = await uploadImage(image, token);
        imageUrl = upload.imageUrl;
      }

      await createPost(
        {
          caption,
          location,
          weddingType,
          images: imageUrl ? [imageUrl] : [],
        },
        token
      );

      alert("Wedding story shared successfully! 🎉");

      navigate("/home");
    } catch (error) {
      console.error(error);
      alert("Something went wrong while creating the post.");
    }
  };

  return (
    <div className="mx-auto max-w-3xl px-6 py-12">
      <h1 className="mb-8 text-4xl font-bold">
        Create Wedding Story 💍
      </h1>

      <form className="space-y-6" onSubmit={handleSubmit}>
        <div>
          <label className="mb-2 block font-medium">
            Caption
          </label>

          <textarea
            rows={4}
            value={caption}
            onChange={(e) => setCaption(e.target.value)}
            className="w-full rounded-xl border p-4"
            placeholder="Share your beautiful wedding story..."
          />
        </div>

        <div>
          <label className="mb-2 block font-medium">
            Location
          </label>

          <input
            type="text"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className="w-full rounded-xl border p-4"
            placeholder="Jaipur, Udaipur, Goa..."
          />
        </div>

        <div>
          <label className="mb-2 block font-medium">
            Wedding Type
          </label>

          <select
            value={weddingType}
            onChange={(e) => setWeddingType(e.target.value)}
            className="w-full rounded-xl border p-4"
          >
            <option>Wedding</option>
            <option>Reception</option>
            <option>Engagement</option>
            <option>Haldi</option>
            <option>Mehendi</option>
            <option>Sangeet</option>
          </select>
        </div>

        <div>
          <label className="mb-2 block font-medium">
            Wedding Photo
          </label>

          <input
            type="file"
            accept="image/*"
            onChange={handleImageChange}
            className="block w-full"
          />

          {preview && (
            <img
              src={preview}
              alt="Preview"
              className="mt-4 h-80 w-full rounded-xl border object-cover"
            />
          )}
        </div>

        <button
          type="submit"
          className="rounded-xl bg-amber-600 px-8 py-4 font-semibold text-white transition hover:bg-amber-700"
        >
          Share Wedding
        </button>
      </form>
    </div>
  );
}