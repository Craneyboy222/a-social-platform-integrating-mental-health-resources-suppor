import Link from 'next/link';

const Custom500 = () => (
  <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
    <h1 className="text-5xl font-bold mb-4">500 - Server Error</h1>
    <p className="text-lg mb-4">Something went wrong on our end. Please try again later.</p>
    <Link href="/">
      <a className="text-blue-500 hover:underline">Go back home</a>
    </Link>
  </div>
);

export default Custom500;
