import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <main className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-4">🏡 MyBuild</h1>
        <p className="text-lg text-gray-700 mb-8">
          Track your home construction journey from foundation to finish.
          Monitor progress, capture photos, and keep notes all in one place.
        </p>

        <nav className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Link
            href="/progress"
            className="p-6 bg-white rounded-lg shadow hover:shadow-lg transition-shadow border border-gray-200"
          >
            <h2 className="text-2xl font-semibold mb-2">📊 Progress</h2>
            <p className="text-gray-600">View construction milestones and timeline</p>
          </Link>

          <Link
            href="/photos"
            className="p-6 bg-white rounded-lg shadow hover:shadow-lg transition-shadow border border-gray-200"
          >
            <h2 className="text-2xl font-semibold mb-2">📸 Photos</h2>
            <p className="text-gray-600">Browse your construction photo gallery</p>
          </Link>

          <Link
            href="/notes"
            className="p-6 bg-white rounded-lg shadow hover:shadow-lg transition-shadow border border-gray-200"
          >
            <h2 className="text-2xl font-semibold mb-2">📝 Notes</h2>
            <p className="text-gray-600">Keep track of updates and important details</p>
          </Link>

          <Link
            href="/settings"
            className="p-6 bg-white rounded-lg shadow hover:shadow-lg transition-shadow border border-gray-200"
          >
            <h2 className="text-2xl font-semibold mb-2">⚙️ Settings</h2>
            <p className="text-gray-600">Manage your project settings</p>
          </Link>
        </nav>
      </main>
    </div>
  );
}
