import Button from "./Button";

export default function EmptyState({
  title,
  description,
  buttonText,
  onClick,
}) {
  return (
    <div className="flex flex-col items-center justify-center rounded-card border border-dashed border-gray-300 bg-white p-12 text-center">

      <div className="mb-6 text-6xl">
        💍
      </div>

      <h2 className="text-2xl font-bold text-text">
        {title}
      </h2>

      <p className="mt-3 max-w-md text-muted">
        {description}
      </p>

      {buttonText && (
        <div className="mt-8">
          <Button onClick={onClick}>
            {buttonText}
          </Button>
        </div>
      )}

    </div>
  );
}