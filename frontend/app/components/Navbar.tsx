"use client"

import Link from "next/link"
import Image from "next/image"
import { usePathname } from "next/navigation"

export default function Navbar() {

  const pathname = usePathname()

  return (

    <div className="bg-[#e5dfcf] px-20 py-4 flex items-center justify-between">

      {/* LOGO */}

      <Link
        href="/student/home"
        className="flex items-center gap-3 bg-white px-6 py-3 rounded-3xl shadow-lg"
      >

        <Image
          src="/logotrue.jpg"
          alt="logo"
          width={38}
          height={38}
        />

        <span className="font-semibold text-gray-700 text-lg">
          Students <span className="text-red-500">guard</span>
        </span>

      </Link>


      {/* MENU */}

      <div className="flex items-center gap-20 text-lg text-gray-700">

        <Link
          href="/student/home"
          className={`px-6 py-2 rounded-full transition ${
            pathname === "/student/home"
              ? "bg-white shadow-md"
              : "hover:text-blue-600"
          }`}
        >
          Home
        </Link>

        <Link
          href="/student/classes"
          className={`px-6 py-2 rounded-full transition ${
            pathname === "/student/classes"
              ? "bg-white shadow-md"
              : "hover:text-blue-600"
          }`}
        >
          Classes
        </Link>

        <Link
          href="/student/assignment"
          className={`px-6 py-2 rounded-full transition ${
            pathname === "/student/assignment"
              ? "bg-white shadow-md"
              : "hover:text-blue-600"
          }`}
        >
          Assignment
        </Link>

      </div>


      {/* BUTTON */}

      <div className="flex gap-6">

        <button className="bg-[#f2b84b] px-8 py-2 rounded-full shadow-md text-white hover:shadow-xl transition">
          Login
        </button>

        <button className="bg-[#6bb6d6] px-8 py-2 rounded-full shadow-md text-white hover:shadow-xl transition">
          Sign Up
        </button>

      </div>

    </div>

  )
}