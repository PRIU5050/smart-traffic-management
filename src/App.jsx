import { useEffect, useState } from "react";

export default function SmartTrafficDashboard() {
  const [vehicles, setVehicles] = useState(365);
  const [congestion, setCongestion] = useState(78);
  const [signals, setSignals] = useState(24);
  const [alerts, setAlerts] = useState(4);

  useEffect(() => {
    const interval = setInterval(() => {
      setVehicles((prev) => prev + Math.floor(Math.random() * 10));

      setCongestion(
        60 + Math.floor(Math.random() * 30)
      );

      setSignals(
        20 + Math.floor(Math.random() * 10)
      );

      setAlerts(
        1 + Math.floor(Math.random() * 6)
      );
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-black text-white p-6">
      <div className="text-center mb-10">
        <h1 className="text-5xl font-bold text-cyan-400 mb-3">
          AI Powered Smart Traffic Management System
        </h1>

        <p className="text-gray-400 text-lg">
          Real-Time Smart City Traffic Monitoring Dashboard
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-zinc-900 p-6 rounded-3xl border border-cyan-500">
          <h2 className="text-gray-400">Total Vehicles</h2>

          <p className="text-5xl font-bold text-cyan-400 mt-3">
            {vehicles}
          </p>
        </div>

        <div className="bg-zinc-900 p-6 rounded-3xl border border-red-500">
          <h2 className="text-gray-400">Congestion Level</h2>

          <p className="text-5xl font-bold text-red-400 mt-3">
            {congestion}%
          </p>
        </div>

        <div className="bg-zinc-900 p-6 rounded-3xl border border-green-500">
          <h2 className="text-gray-400">Signals Active</h2>

          <p className="text-5xl font-bold text-green-400 mt-3">
            {signals}
          </p>
        </div>

        <div className="bg-zinc-900 p-6 rounded-3xl border border-yellow-500">
          <h2 className="text-gray-400">Emergency Alerts</h2>

          <p className="text-5xl font-bold text-yellow-300 mt-3">
            {alerts}
          </p>
        </div>
      </div>

      <div className="mt-10 bg-zinc-900 p-6 rounded-3xl border border-cyan-500">
        <h2 className="text-2xl font-bold text-cyan-400 mb-4">
          AI Traffic Analysis
        </h2>

        <div className="w-full bg-zinc-700 h-6 rounded-full overflow-hidden">
          <div
            className="bg-cyan-400 h-6"
            style={{ width: `${congestion}%` }}
          ></div>
        </div>

        <p className="mt-4 text-gray-300">
          AI system dynamically adjusting traffic signals based on
          vehicle density and emergency routes.
        </p>
      </div>
    </div>
  );
}