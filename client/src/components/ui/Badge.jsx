import clsx from "clsx";

const variants = {
  primary: "bg-[#F5EBDD] text-[#C8743B]",

  success: "bg-green-100 text-green-700",

  warning: "bg-yellow-100 text-yellow-700",

  danger: "bg-red-100 text-red-700",
};

export default function Badge({
  children,
  variant = "primary",
  className = "",
}) {
  return (
    <span
      className={clsx(
        "rounded-full px-3 py-1 text-xs font-semibold",
        variants[variant],
        className
      )}
    >
      {children}
    </span>
  );
}