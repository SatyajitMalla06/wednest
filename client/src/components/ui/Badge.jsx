export default function Badge({
  children,
  color = "primary",
  className = "",
}) {
  const colors = {
    primary: "bg-[#F4E7DA] text-[#C8743B]",
    success: "bg-green-100 text-green-700",
    dark: "bg-gray-900 text-white",
  };

  return (
    <span
      className={`
        inline-flex
        items-center
        rounded-full
        px-4
        py-2
        text-sm
        font-medium
        ${colors[color]}
        ${className}
      `}
    >
      {children}
    </span>
  );
}