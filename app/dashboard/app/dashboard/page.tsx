export default function Dashboard() {
  return (
    <main className="min-h-screen bg-gray-100 p-10">

      <h1 className="text-5xl font-bold text-blue-700">
        StudyPilot Dashboard
      </h1>

      <p className="mt-4 text-xl text-gray-600">
        Welcome to your Student Toolkit + AI
      </p>

      <div className="grid md:grid-cols-2 gap-6 mt-10">

        <div className="bg-white p-6 rounded-xl shadow">
          🤖 AI Notes
        </div>

        <div className="bg-white p-6 rounded-xl shadow">
          📄 PDF Tools
        </div>

        <div className="bg-white p-6 rounded-xl shadow">
          📚 Flashcards
        </div>

        <div className="bg-white p-6 rounded-xl shadow">
          📝 Notes Maker
        </div>

      </div>

    </main>
  );
}