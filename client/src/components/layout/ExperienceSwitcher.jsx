import {
  useExperience,
  testExport,
} from "../../context/ExperienceContext";

console.log(testExport());

export default function ExperienceSwitcher() {
  const { mode, setMode } = useExperience();

  return (
    <div className="flex items-center gap-2 rounded-full bg-white p-2 shadow-lg">

      <button
        onClick={() => setMode("classic")}
        className={`rounded-full px-4 py-2 ${
          mode === "classic"
            ? "bg-[#C8743B] text-white"
            : ""
        }`}
      >
        🌿
      </button>

      <button
        onClick={() => setMode("enhanced")}
        className={`rounded-full px-4 py-2 ${
          mode === "enhanced"
            ? "bg-[#C8743B] text-white"
            : ""
        }`}
      >
        ✨
      </button>

      <button
        onClick={() => setMode("immersive")}
        className={`rounded-full px-4 py-2 ${
          mode === "immersive"
            ? "bg-[#C8743B] text-white"
            : ""
        }`}
      >
        🌌
      </button>

    </div>
  );
}