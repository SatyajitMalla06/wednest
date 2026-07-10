import { useState } from "react";

export default function CreatePost() {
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

  return (
    <div className="mx-auto max-w-3xl px-6 py-12">

      <h1 className="mb-8 text-4xl font-bold">
        Create Wedding Story 💍
      </h1>

      <form className="space-y-6">

        <div>
          <label className="mb-2 block font-medium">
            Caption
          </label>

          <textarea
            rows={4}
            value={caption}
            onChange={(e) => setCaption(e.target.value)}
            className="w-full rounded-xl border p-4"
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
        className="mt-4 h-80 w-full rounded-xl object-cover border"
        />
        )}
        </div>
        <button
          type="submit"
          className="rounded-xl bg-amber-600 px-8 py-4 font-semibold text-white hover:bg-amber-700"
        >
          Share Wedding
        </button>

      </form>

    </div>
  );
}