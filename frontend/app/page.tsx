import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center h-screen">

      <h1 className="text-4xl font-bold mb-6">
        Student Guard
      </h1>

      <Link href="/login">
        <button className="bg-blue-500 text-white px-6 py-3 rounded">
          Go to Login
        </button>
      </Link>

    </div>
  )
}