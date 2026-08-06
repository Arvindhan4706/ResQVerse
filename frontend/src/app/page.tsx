import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-8 text-center">
      <h1 className="text-5xl font-extrabold text-blue-900 mb-6">ResQVerse AI</h1>
      <p className="text-xl text-gray-700 max-w-2xl mb-12">
        Intelligent Disaster Response & Resource Coordination Platform
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl">
        <Link href="/citizen" className="p-6 bg-white rounded-xl shadow hover:shadow-lg transition">
          <h2 className="text-2xl font-bold text-blue-600 mb-2">Citizen Portal</h2>
          <p className="text-gray-600">Report emergencies and request rescue</p>
        </Link>
        
        <Link href="/authority" className="p-6 bg-white rounded-xl shadow hover:shadow-lg transition">
          <h2 className="text-2xl font-bold text-red-600 mb-2">Command Center</h2>
          <p className="text-gray-600">Authority dashboard for incident management</p>
        </Link>

        <Link href="/hospital" className="p-6 bg-white rounded-xl shadow hover:shadow-lg transition">
          <h2 className="text-2xl font-bold text-green-600 mb-2">Hospitals</h2>
          <p className="text-gray-600">Manage emergency bed capacity</p>
        </Link>

        <Link href="/shelter" className="p-6 bg-white rounded-xl shadow hover:shadow-lg transition">
          <h2 className="text-2xl font-bold text-purple-600 mb-2">Shelters</h2>
          <p className="text-gray-600">Track shelter occupancy and resources</p>
        </Link>
      </div>

      <div className="mt-12">
        <Link href="/login" className="text-blue-500 hover:underline">
          Login / Register
        </Link>
      </div>
    </div>
  );
}
