import clsx from "clsx";

const variants = {
  default: "bg-white",

  elevated: "bg-white shadow-xl",

  glass:
    "bg-white/70 backdrop-blur-xl border border-white/40",

  premium:
    "bg-gradient-to-br from-white to-[#FFF8F2] shadow-xl",
};

export default function Card({
  children,
  variant = "default",
  className = "",
  hover = true,
  ...props
}) {
  return (
    <div
      {...props}
      className={clsx(
        "rounded-3xl border border-gray-100 p-6 transition-all duration-300",
        hover &&
          "hover:-translate-y-1 hover:shadow-2xl",
        variants[variant],
        className
      )}
    >
      {children}
    </div>
  );
}