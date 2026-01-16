import Link from "next/link";
import { supabase } from "@/lib/supabase";

export const dynamic = "force-dynamic";

type Milestone = {
  id: number;
  title: string;
  description: string | null;
  status: "completed" | "in_progress" | "pending";
};

export default async function Progress() {
  const { data: milestones, error } = await supabase
    .from("milestones")
    .select("*")
    .order("created_at", { ascending: true });

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "bg-green-100 text-green-800 border-green-300";
      case "in_progress":
        return "bg-blue-100 text-blue-800 border-blue-300";
      case "pending":
        return "bg-gray-100 text-gray-600 border-gray-300";
      default:
        return "bg-gray-100 text-gray-600 border-gray-300";
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <main className="max-w-4xl mx-auto">
        <div className="mb-6">
          <Link href="/" className="text-blue-600 hover:underline">
            ← Back to Dashboard
          </Link>
        </div>

        <h1 className="text-4xl font-bold mb-2">📊 Construction Progress</h1>
        <p className="text-gray-600 mb-8">
          Track your construction milestones
        </p>

        {error && (
          <p className="text-red-600">Failed to load milestones</p>
        )}

        {!milestones || milestones.length === 0 ? (
          <p className="text-gray-500">No milestones added yet.</p>
        ) : (
          <div className="space-y-4">
            {milestones.map((milestone: Milestone) => (
              <div
                key={milestone.id}
                className="p-6 bg-white rounded-lg shadow border border-gray-200"
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h2 className="text-2xl font-semibold mb-2">
                      {milestone.title}
                    </h2>
                    {milestone.description && (
                      <p className="text-gray-600">
                        {milestone.description}
                      </p>
                    )}
                  </div>

                  <span
                    className={`px-3 py-1 rounded-full text-sm font-medium border ${getStatusColor(
                      milestone.status
                    )}`}
                  >
                    {milestone.status.replace("_", " ")}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
