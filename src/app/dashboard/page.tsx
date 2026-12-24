import { auth, signOut } from "@/lib/auth";
import { redirect } from "next/navigation";
import { StartSessionForm } from "@/components/StartSessionForm";
import { SessionsList } from "@/components/SessionsList";
import { getRecentSessions, getStats, getUserTimeZone } from "@/lib/sessions";
import { formatDuration } from "@/lib/time";

export default async function DashboardPage() {
  const session = await auth();

  // Protect the route
  if (!session) {
    redirect("/auth/signin");
  }

  const userId = session.user.id;
  const timeZone = await getUserTimeZone(userId);
  const [stats, sessions] = await Promise.all([
    getStats(userId, timeZone),
    getRecentSessions(userId),
  ]);

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      {/* Navigation */}
      <nav className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-xl font-bold">Gaming Companion</h1>
          
          <div className="flex items-center gap-4">
            <span className="text-sm text-gray-600">
              Welcome, {session.user.name}
            </span>
            <form
              action={async () => {
                "use server";
                await signOut({ redirectTo: "/" });
              }}
            >
              <button 
                type="submit"
                className="text-sm text-red-600 hover:text-red-800"
              >
                Sign Out
              </button>
            </form>
          </div>
        </div>
      </nav>

      {/* Dashboard Content */}
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h2 className="text-2xl font-bold mb-2">Dashboard</h2>
          <p className="text-gray-600">Track and manage your gaming sessions</p>
        </div>

        {/* Quick Stats */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white p-6 rounded-lg shadow-sm">
            <h3 className="font-semibold text-gray-600 mb-2">Total Sessions</h3>
            <p className="text-2xl font-bold">{stats.totalSessions}</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-sm">
            <h3 className="font-semibold text-gray-600 mb-2">Time Played</h3>
            <p className="text-2xl font-bold">{formatDuration(stats.totalMinutes)}</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-sm">
            <h3 className="font-semibold text-gray-600 mb-2">Current Streak</h3>
            <p className="text-2xl font-bold">
              {stats.currentStreak} {stats.currentStreak === 1 ? "day" : "days"}
            </p>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm mb-8">
          <h3 className="text-lg font-semibold mb-4">Start New Session</h3>
          <StartSessionForm hasActiveSession={stats.hasActiveSession} />
        </div>

        {/* Recent Sessions */}
        <div className="bg-white p-6 rounded-lg shadow-sm">
          <h3 className="text-lg font-semibold mb-4">Recent Sessions</h3>
          <SessionsList sessions={sessions} timeZone={timeZone} />
        </div>
      </div>
    </div>
  );
}