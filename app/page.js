export default function Home() {
  return (
    <main className="bg-gray-950 text-white min-h-screen px-6">

      <section className="text-center py-20">
        <h1 className="text-5xl font-bold">Bennito</h1>
        <p className="text-gray-400 mt-3 text-lg">
          Industrial Software Engineer | Automation | IoT | PLC
        </p>
      </section>

      <section className="max-w-3xl mx-auto text-center py-10">
        <h2 className="text-2xl font-bold mb-4">About Me</h2>
        <p className="text-gray-400">
          I build industrial automation systems, IoT solutions, and scalable software.
        </p>
      </section>

      <section className="max-w-6xl mx-auto py-16">
        <h2 className="text-3xl font-bold text-center mb-10">Projects</h2>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-gray-900 p-6 rounded-xl border border-gray-800">
            <h3 className="text-xl font-bold">PLC Automation System</h3>
            <p className="text-gray-400 mt-2">
              Automated system using Omron PLC.
            </p>
            <p className="text-green-400 mt-2">
              ✔ Reduced manual work by 40%
            </p>
          </div>

          <div className="bg-gray-900 p-6 rounded-xl border border-gray-800">
            <h3 className="text-xl font-bold">IoT Monitoring Dashboard</h3>
            <p className="text-gray-400 mt-2">
              Real-time monitoring system.
            </p>
            <p className="text-green-400 mt-2">
              ✔ Live data visualization
            </p>
          </div>
        </div>
      </section>

      <section className="text-center py-16">
        <h2 className="text-2xl font-bold mb-4">Contact</h2>
        <p className="text-gray-400">your@email.com</p>
      </section>

    </main>
  );
}
