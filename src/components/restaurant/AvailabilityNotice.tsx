export function AvailabilityNotice({ available }: { available: boolean }) {
  if (available) return null;
  return (
    <span className="text-xs font-semibold text-amber-700">Currently unavailable</span>
  );
}
