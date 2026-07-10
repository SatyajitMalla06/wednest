export default function Card({
  children,
  className = "",
  hover = true,
}) {
  return (
    <div
      className={`
        overflow-hidden
        rounded-3xl
        bg-white
        border
        border-gray-100
        shadow-md
        transition-all
        duration-300
        ${
          hover
            ? "hover:-translate-y-2 hover:shadow-2xl"
            : ""
        }
        ${className}
      `}
    >
      {children}
    </div>
  );
}