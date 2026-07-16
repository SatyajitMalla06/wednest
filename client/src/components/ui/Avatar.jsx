import clsx from "clsx";

export default function Avatar({
  src,
  name = "",
  size = "md",
}) {
  const sizes = {
    sm: "h-10 w-10",

    md: "h-14 w-14",

    lg: "h-20 w-20",
  };

  if (src) {
    return (
      <img
        src={src}
        alt={name}
        className={clsx(
          "rounded-full object-cover",
          sizes[size]
        )}
      />
    );
  }

  return (
    <div
      className={clsx(
        "flex items-center justify-center rounded-full bg-[#F5EBDD] font-bold text-[#C8743B]",
        sizes[size]
      )}
    >
      {name.charAt(0).toUpperCase()}
    </div>
  );
}