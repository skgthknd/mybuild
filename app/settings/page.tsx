import Link from "next/link";

export default function Settings() {
  const settingsSections = [
    {
      title: "Project Information",
      description: "Basic details about your construction project",
      fields: [
        { label: "Project Name", value: "My Dream Home" },
        { label: "Location", value: "123 Main St, Anytown, USA" },
        { label: "Start Date", value: "January 1, 2024" }
      ]
    },
    {
      title: "Team Contacts",
      description: "Key people involved in your project",
      fields: [
        { label: "General Contractor", value: "BuildRight Construction" },
        { label: "Architect", value: "Design Studio Inc." },
        { label: "Project Manager", value: "John Smith" }
      ]
    },
    {
      title: "Notifications",
      description: "How you want to receive updates",
      fields: [
        { label: "Email Notifications", value: "Enabled" },
        { label: "Weekly Summary", value: "Enabled" },
        { label: "Milestone Alerts", value: "Enabled" }
      ]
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

        <h1 className="text-4xl font-bold mb-2">⚙️ Project Settings</h1>
        <p className="text-gray-600 mb-8">
          Manage your project information and preferences
        </p>

        <div className="space-y-6">
          {settingsSections.map((section, index) => (
            <div
              key={index}
              className="p-6 bg-white rounded-lg shadow border border-gray-200"
            >
              <h2 className="text-2xl font-semibold mb-2">{section.title}</h2>
              <p className="text-gray-600 mb-4">{section.description}</p>

              <div className="space-y-3">
                {section.fields.map((field, fieldIndex) => (
                  <div
                    key={fieldIndex}
                    className="flex justify-between items-center py-2 border-b border-gray-100 last:border-b-0"
                  >
                    <span className="text-gray-700 font-medium">
                      {field.label}
                    </span>
                    <span className="text-gray-600">{field.value}</span>
                  </div>
                ))}
              </div>

              <button className="mt-4 px-4 py-2 text-sm bg-gray-100 text-gray-700 rounded hover:bg-gray-200 transition-colors">
                Edit {section.title}
              </button>
            </div>
          ))}
        </div>

        <div className="mt-8 p-6 bg-yellow-50 rounded-lg border border-yellow-200">
          <p className="text-sm text-yellow-800">
            <strong>Note:</strong> Settings are currently placeholder values.
            Full settings management will be available with database integration.
          </p>
        </div>
      </main>
    </div>
  );
}
