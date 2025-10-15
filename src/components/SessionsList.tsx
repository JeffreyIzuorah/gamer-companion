import { endSessionAction, listRecentSessions } from "@/app/actions/sessions";

export async function SessionsList() {
  const sessions = await listRecentSessions();

  const formatDuration = (minutes: number | null) => {
    if (minutes === null) return "Active";
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return hours > 0 ? `${hours}h ${mins}m` : `${mins}m`;
  };

  const formatDate = (date: Date) => {
    return new Date(date).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  if (sessions.length === 0) {
    return (
      <div className="text-center text-gray-500 py-8">
        <p>No gaming sessions yet. Start your first session above!</p>
      </div>
    );
  }

  async function endAction(formData: FormData) {
    "use server";
    const id = String(formData.get("id"));
    await endSessionAction(id);
  }

  return (
    <div className="space-y-4">
      {sessions.map((session) => (
        <div
          key={session.id}
          className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50 transition-colors"
        >
          <div className="flex justify-between items-start">
            <div className="flex-1">
              <h4 className="font-semibold text-lg">{session.game.title}</h4>
              <p className="text-sm text-gray-600">
                Started: {formatDate(session.startedAt)}
              </p>
              {session.endedAt && (
                <p className="text-sm text-gray-600">
                  Ended: {formatDate(session.endedAt)}
                </p>
              )}
              {session.mood && (
                <p className="text-sm text-gray-600">Mood: {session.mood}</p>
              )}
              {session.notes && (
                <p className="text-sm text-gray-700 mt-2">{session.notes}</p>
              )}
            </div>
            <div className="text-right">
              <span
                className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${
                  session.endedAt
                    ? "bg-gray-200 text-gray-700"
                    : "bg-green-100 text-green-700"
                }`}
              >
                {formatDuration(session.duration as number | null)}
              </span>
              {!session.endedAt && (
                <form action={endAction}>
                  <input type="hidden" name="id" value={session.id} />
                  <button
                    type="submit"
                    className="mt-2 block bg-red-500 hover:bg-red-600 text-white px-4 py-1 rounded text-sm transition-colors"
                  >
                    End Session
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}