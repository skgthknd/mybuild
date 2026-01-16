import Link from "next/link";

export default function Notes() {
  const sampleNotes = [
    {
      id: 1,
      date: "2024-01-15",
      title: "Foundation Inspection Complete",
      content: "Inspector approved the foundation work. Ready to proceed with framing."
    },
    {
      id: 2,
      date: "2024-01-10",
      title: "Electrical Planning",
      content: "Discussed electrical panel location and outlet placements with electrician."
    },
    {
      id: 3,
      date: "2024-01-05",
      title: "Site Meeting",
      content: "Met with contractor to review timeline and upcoming milestones."
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <main className="max-w-4xl mx-auto">
        <div className="mb-6">
          <Link href="/" className="text-blue-600 hover:underline">
            ← Back to Dashboard
          </Link>
        </div>

        <h1 className="text-4xl font-bold mb-2">📝 Notes & Updates</h1>
        <p className="text-gray-600 mb-8">
          Keep track of important updates and decisions
        </p>

        <div className="mb-6">
          <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
            + Add New Note
          </button>
        </div>

        <div className="space-y-4">
          {sampleNotes.map((note) => (
            <div
              key={note.id}
              className="p-6 bg-white rounded-lg shadow border border-gray-200"
            >
              <div className="flex items-start justify-between mb-2">
                <h2 className="text-xl font-semibold">{note.title}</h2>
                <span className="text-sm text-gray-500">{note.date}</span>
              </div>
              <p className="text-gray-700">{note.content}</p>
            </div>
          ))}
        </div>

        <div className="mt-8 p-6 bg-blue-50 rounded-lg border border-blue-200">
          <p className="text-sm text-blue-800">
            <strong>Note:</strong> This is placeholder data. Full note functionality
            will be added with database integration.
          </p>
        </div>
      </main>
    </div>
  );
}
