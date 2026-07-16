import clsx from "clsx";

export default function Select({
  label,
  error,
  className = "",
  children,
  ...props
}) {
  return (
    <div className="space-y-2">

      {label && (
        <label className="text-sm font-semibold text-gray-700">
          {label}
        </label>
      )}

      <select
        {...props}
        className={clsx(
          "w-full rounded-2xl border border-gray-300 bg-white px-5 py-3 outline-none transition-all duration-300",
          "focus:border-[#C8743B] focus:ring-4 focus:ring-[#F5EBDD]",
          error && "border-red-500 focus:ring-red-100",
          className
        )}
      >
        {children}
      </select>

      {error && (
        <p className="text-sm text-red-500">
          {error}
        </p>
      )}

    </div>
  );
}