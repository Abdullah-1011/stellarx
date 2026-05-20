import Link from "next/link";

export default function RootNotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0a0a0f]">
      <div className="text-center">
        <h1 className="text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-purple-600">
          404
        </h1>
        <p className="mt-4 text-gray-400">Page not found</p>
        <Link
          href="/"
          className="inline-block mt-6 px-6 py-2 rounded-lg bg-purple-600 text-white hover:bg-purple-500 transition-colors"
        >
          Go Home
        </Link>
      </div>
    </div>
  );
}
