export default function SectionTitle({
  badge,
  title,
  subtitle,
}) {
  return (
    <div className="mx-auto mb-14 max-w-3xl text-center">
      {badge && (
        <p className="font-semibold uppercase tracking-[0.3em] text-[#C8743B]">
          {badge}
        </p>
      )}

      <h2 className="mt-4 text-4xl font-bold text-gray-900">
        {title}
      </h2>

      {subtitle && (
        <p className="mt-4 text-lg text-gray-500">
          {subtitle}
        </p>
      )}
    </div>
  );
}