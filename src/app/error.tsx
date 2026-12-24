"use client";

export default function Error({ reset }: { error: Error; reset: () => void }) {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 flex items-center justify-center p-4">
      <div className="bg-white p-8 rounded-lg shadow-sm max-w-md text-center">
        <h1 className="text-xl font-bold mb-2">Something went wrong</h1>
        <p className="text-gray-600 mb-6">
          The page couldn&apos;t load. This is usually temporary.
        </p>
        <button
          onClick={reset}
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-semibold"
        >
          Try again
        </button>
      </div>
    </div>
  );
}
