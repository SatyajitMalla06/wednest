import clsx from "clsx";

const variants = {
  primary:
    "bg-[#C8743B] text-white hover:bg-[#A45D2E] shadow-md",

  secondary:
    "border border-[#C8743B] text-[#C8743B] hover:bg-[#F5EBDD]",

  ghost:
    "text-gray-700 hover:bg-gray-100",
};

const sizes = {
  sm: "px-4 py-2 text-sm",

  md: "px-6 py-3 text-base",

  lg: "px-8 py-4 text-lg",
};

export default function Button({
  children,
  variant = "primary",
  size = "md",
  className = "",
  ...props
}) {
  return (
    <button
      {...props}
      className={clsx(
        "rounded-2xl font-semibold transition-all duration-300 active:scale-95",
        variants[variant],
        sizes[size],
        className
      )}
    >
      {children}
    </button>
  );
}