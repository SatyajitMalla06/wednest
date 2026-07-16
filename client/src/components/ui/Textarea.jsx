import clsx from "clsx";

export default function Textarea({
  label,
  error,
  className = "",
  ...props
}) {
  return (
    <div className="space-y-2">

      {label && (
        <label className="text-sm font-semibold text-gray-700">
          {label}
        </label>
      )}

      <textarea
        {...props}
        className={clsx(
          "w-full rounded-2xl border border-gray-300 bg-white px-5 py-3 outline-none transition-all duration-300 resize-none",
          "focus:border-[#C8743B] focus:ring-4 focus:ring-[#F5EBDD]",
          error && "border-red-500 focus:ring-red-100",
          className
        )}
      />

      {error && (
        <p className="text-sm text-red-500">
          {error}
        </p>
      )}

    </div>
  );
}