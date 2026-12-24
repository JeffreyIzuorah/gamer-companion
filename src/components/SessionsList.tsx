import type { RecentSession } from "@/lib/sessions";
import { formatDateTime, formatDuration } from "@/lib/time";
import { DeleteSessionButton, EndSessionButton } from "./SessionActions";

const MOOD_LABELS: Record<string, string> = {
  HAPPY: "Happy",
  NEUTRAL: "Neutral",
  FRUSTRATED: "Frustrated",
  EXCITED: "Excited",
  FOCUSED: "Focused",
  TIRED: "Tired",
};

export function SessionsList({
  sessions,
  timeZone,
}: {
  sessions: RecentSession[];
  timeZone: string;
}) {
  if (sessions.length === 0) {
    return (
      <div className="text-center text-gray-500 py-8">
        <p>No gaming sessions yet. Start your first session above!</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {sessions.map((session) => (
        <div
          key={session.id}
          className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50 transition-colors"
        >
          <div className="flex justify-between items-start gap-4">
            <div className="flex-1 min-w-0">
              <h4 className="font-semibold text-lg break-words">{session.game.title}</h4>
              <p className="text-sm text-gray-600">
                Started: {formatDateTime(session.startedAt, timeZone)}
              </p>
              {session.endedAt && (
                <p className="text-sm text-gray-600">
                  Ended: {formatDateTime(session.endedAt, timeZone)}
                </p>
              )}
              {session.mood && (
                <p className="text-sm text-gray-600">
                  Mood: {MOOD_LABELS[session.mood] ?? session.mood}
                </p>
              )}
              {session.notes && (
                <p className="text-sm text-gray-700 mt-2 whitespace-pre-line break-words">
                  {session.notes}
                </p>
              )}
            </div>
            <div className="text-right shrink-0">
              <span
                className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${
                  session.endedAt
                    ? "bg-gray-200 text-gray-700"
                    : "bg-green-100 text-green-700"
                }`}
              >
                {session.durationMinutes === null
                  ? "Active"
                  : formatDuration(session.durationMinutes)}
              </span>
              {!session.endedAt && <EndSessionButton id={session.id} />}
              <DeleteSessionButton id={session.id} />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
