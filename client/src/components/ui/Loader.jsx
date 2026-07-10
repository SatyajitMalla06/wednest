export default function Loader({
  size = "md",
}) {
  const sizes = {
    sm: "h-5 w-5 border-2",
    md: "h-8 w-8 border-4",
    lg: "h-12 w-12 border-4",
  };

  return (
    <div
      className={`
        animate-spin
        rounded-full
        border-primary
        border-t-transparent
        ${sizes[size]}
      `}
    />
  );
}