export function Skeleton({
  className = "",
  width,
  height,
}: {
  className?: string;
  width?: string | number;
  height?: string | number;
}) {
  return (
    <span
      aria-hidden="true"
      className={`inline-block animate-pulse rounded-[var(--radius-md)] bg-surface-2 ${className}`}
      style={{ width, height }}
    />
  );
}
