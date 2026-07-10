export default function Avatar({
  src,
  alt,
  size = "md",
}) {
  const sizes = {
    sm: "h-10 w-10",
    md: "h-14 w-14",
    lg: "h-20 w-20",
  };

  return (
    <img
      src={src}
      alt={alt}
      className={`
        rounded-full
        object-cover
        ${sizes[size]}
      `}
    />
  );
}