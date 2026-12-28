import { Badge } from "@/components/ui/Badge";
import type { StatusEvent } from "@/types/domain";

export function StatusTimeline({ events }: { events: StatusEvent[] }) {
  return (
    <ol className="space-y-3">
      {events.map((event) => (
        <li key={event.id} className="flex flex-wrap items-center gap-2 text-sm">
          <Badge tone={event.toStatus === "delivered" ? "success" : "info"}>
            {event.toStatus.replaceAll("_", " ")}
          </Badge>
          <span className="text-stone-600">
            {new Date(event.occurredAt).toLocaleString()}
          </span>
          {event.fromStatus ? (
            <span className="text-xs text-stone-400">
              from {event.fromStatus.replaceAll("_", " ")}
            </span>
          ) : null}
        </li>
      ))}
    </ol>
  );
}
