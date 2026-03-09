export default function HomeLanding() {
  return (
    <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white pt-24">

      <div className="max-w-7xl mx-auto px-6 py-24 grid md:grid-cols-2 gap-12 items-center">

        {/* Text */}
        <div>
          <h1 className="text-5xl font-bold leading-tight mb-6">
            Expert Installation Services for Your Home & Business
          </h1>

          <p className="text-lg text-blue-100 mb-8">
            Specializing in solar energy, water systems, and electrical
            installations. Quality work, reliable service, sustainable
            solutions.
          </p>

          <div className="flex gap-4">
            <button className="bg-white text-blue-700 px-6 py-3 rounded-lg font-semibold hover:bg-gray-200">
              Get a Free Quote
            </button>

            <button className="border border-white px-6 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-700 transition">
              View Services
            </button>
          </div>
        </div>
        <div>
          <img
            src="/worker.jpg"
            alt="Installation technician"
            className="rounded-2xl shadow-xl"
          />
        </div>

      </div>

    </section>
  );
}