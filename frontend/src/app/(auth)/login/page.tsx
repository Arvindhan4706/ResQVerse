export default function LoginPage() {
  return (
    <div className="flex h-screen items-center justify-center bg-gray-100">
      <div className="p-8 bg-white shadow rounded-lg w-96">
        <h1 className="text-2xl font-bold mb-6 text-center">Login to ResQVerse</h1>
        <button className="w-full bg-blue-600 text-white p-2 rounded mb-4 hover:bg-blue-700">
          Sign In with Google
        </button>
        <button className="w-full bg-gray-200 text-gray-800 p-2 rounded hover:bg-gray-300">
          Continue as Guest
        </button>
      </div>
    </div>
  );
}
