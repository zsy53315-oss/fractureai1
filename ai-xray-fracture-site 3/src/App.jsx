export default function App() {
  return (
    <div className="min-h-screen bg-gray-100 text-gray-900">
      <header className="bg-black text-white py-6 shadow-lg">
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <h1 className="text-3xl font-bold">AI Fracture Detection</h1>
          <button className="bg-white text-black px-5 py-2 rounded-xl font-semibold">
            Upload X-Ray
          </button>
        </div>
      </header>

      <section className="max-w-7xl mx-auto px-6 py-20 grid lg:grid-cols-2 gap-10 items-center">
        <div>
          <h2 className="text-5xl font-bold leading-tight mb-6">
            AI-Based Bone Fracture Recognition Platform
          </h2>

          <p className="text-lg text-gray-600 mb-8 leading-relaxed">
            Upload an X-ray image and let the AI model analyze possible fractures.
          </p>

          <button className="bg-black text-white px-6 py-3 rounded-2xl font-semibold">
            Start Detection
          </button>
        </div>

        <div>
          <img
            src="https://images.unsplash.com/photo-1581595219315-a187dd40c322?q=80&w=1200&auto=format&fit=crop"
            alt="Xray"
            className="rounded-3xl shadow-2xl object-cover h-[500px] w-full"
          />
        </div>
      </section>
    </div>
  );
}
