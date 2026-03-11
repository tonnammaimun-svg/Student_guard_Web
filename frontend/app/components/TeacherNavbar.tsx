import Link from "next/link"

export default function TeacherNavbar() {

  return (

    <div className="w-full bg-[#ded9cc] py-4 shadow-sm">

      <div className="max-w-7xl mx-auto flex items-center justify-between px-6">

        {/* LOGO */}

        <div className="bg-white px-6 py-3 rounded-2xl shadow-md">
          Students <span className="text-red-400">guard</span>
        </div>


        {/* MENU */}

        <div className="flex gap-10 text-lg">

          <Link href="/teacher/home">
            Home
          </Link>

          <Link
            href="/teacher/classes"
            className="bg-white px-6 py-2 rounded-full shadow-md"
          >
            Classes
          </Link>

          <Link href="/teacher/assignment">
            Assignment
          </Link>

          <Link href="/teacher/dropout">
            Drop out
          </Link>

        </div>


        {/* BUTTON */}

        <div className="flex gap-4">

          <button className="bg-yellow-400 text-white px-6 py-2 rounded-full shadow-md">
            Login
          </button>

          <button className="bg-sky-400 text-white px-6 py-2 rounded-full shadow-md">
            Sign Up
          </button>

        </div>

      </div>

    </div>

  )

}