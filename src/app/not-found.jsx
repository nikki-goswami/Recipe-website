import Link from "next/link";
export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 px-4">

      {/* Error Code */}
      <h1 className="text-7xl font-extrabold text-orange-500">404</h1>

      {/* Message */}
      <h2 className="mt-4 text-2xl font-semibold text-gray-800">
        Page Not Found
      </h2>

      <p className="mt-2 text-gray-600 text-center max-w-md">
        Sorry, the page you are looking for doesn’t exist or has been moved.
      </p>

      {/* Button */}
      <Link
        href="/"
        className="mt-6 px-6 py-2 rounded-full bg-orange-500 text-white font-medium hover:bg-orange-600 transition"
      >
        Go Back Home
      </Link>

    </div>
  );
}
