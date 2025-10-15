import { startSessionAction } from "@/app/actions/sessions";

export async function StartSessionForm() {
    async function action(formData: FormData) {
        "use server";
        await startSessionAction(formData);
    }

    return (
        <form action={action} className="space-y-4">
            <div>
                <label htmlFor="gameTitle" className="block text-sm font-medium mb-1">
                    Game Title *
                </label>
                <input
                    type="text"
                    id="gameTitle"
                    name="gameTitle"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="e.g. Valorant, League of Legends"
                    required
                />
            </div>

            <div>
                <label htmlFor="mood" className="block text-sm font-medium mb-1">
                    Mood (optional)
                </label>
                <select
                    id="mood"
                    name="mood"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                    <option value="">Select mood...</option>
                    <option value="HAPPY">Happy</option>
                    <option value="EXCITED">Excited</option>
                    <option value="FOCUSED">Focused</option>
                    <option value="NEUTRAL">Neutral</option>
                    <option value="FRUSTRATED">Frustrated</option>
                    <option value="TIRED">Tired</option>
                </select>
            </div>

            <div>
                <label htmlFor="notes" className="block text-sm font-medium mb-1">
                    Notes (optional)
                </label>
                <textarea
                    id="notes"
                    name="notes"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Any thoughts about this session?"
                    rows={3}
                />
            </div>

            <button
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors"
            >
                Start Gaming Session
            </button>
        </form>
    );
}