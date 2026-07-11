export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-blue-100 to-white">

      {/* Navigation */}
      <nav className="bg-white shadow-md">
        <div className="max-w-7xl mx-auto flex justify-between items-center px-8 py-5">

          <h1 className="text-3xl font-bold text-blue-700">
            StudyPilot
          </h1>

          <div className="flex gap-6 font-medium text-gray-700">
            <a href="#" className="hover:text-blue-600">Home</a>
            <a href="#" className="hover:text-blue-600">Tools</a>
            <a href="#" className="hover:text-blue-600">AI</a>
            <a href="#" className="hover:text-blue-600">Notes</a>
            <a href="#" className="hover:text-blue-600">Premium</a>
            <a href="#" className="hover:text-blue-600">Contact</a>
          </div>

        </div>
      </nav>

      {/* Hero Section */}

      <section className="text-center py-24">

        <h2 className="text-6xl font-extrabold text-blue-700">
          StudyPilot
        </h2>

        <p className="mt-6 text-2xl text-gray-600">
          Your Complete Student Toolkit + AI
        </p>

        <button className="mt-8 bg-blue-600 text-white px-8 py-3 rounded-xl hover:bg-blue-700">
          Get Started
        </button>

      </section>
<section className="max-w-6xl mx-auto py-20 px-8">

  <h2 className="text-4xl font-bold text-center mb-12">
    Student Toolkit
  </h2>

  <div className="grid md:grid-cols-3 gap-8">

    <div className="bg-white shadow-lg rounded-xl p-6">
      <h3 className="text-2xl font-bold">
        🤖 AI Notes
      </h3>

      <p className="mt-4 text-gray-600">
        Generate smart notes instantly.
      </p>
    </div>

    <div className="bg-white shadow-lg rounded-xl p-6">
      <h3 className="text-2xl font-bold">
        📄 PDF Tools
      </h3>

      <p className="mt-4 text-gray-600">
        Merge, Split and Compress PDF files.
      </p>
    </div>

    <div className="bg-white shadow-lg rounded-xl p-6">
      <h3 className="text-2xl font-bold">
        📚 Flashcards
      </h3>

      <p className="mt-4 text-gray-600">
        Study faster using AI Flashcards.
      </p>
    </div>

  </div>

</section>
    </main>
  );
}