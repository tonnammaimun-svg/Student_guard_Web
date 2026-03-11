"use client"

import { useState } from "react"
import Link from "next/link"

export default function TeacherHome() {

  const [classes, setClasses] = useState([
    { subject: "Math", room: "M.4/1", color: "bg-[#4aa3c7]" },
    { subject: "Math", room: "M.4/2", color: "bg-[#4aa3c7]" },
    { subject: "Physics", room: "M.5/1", color: "bg-[#e25555]" },
    { subject: "English", room: "M.3/2", color: "bg-[#f2c46d]" },
  ])

  const addClass = () => {

    const subject = prompt("Enter subject (ex: Math)")
    if (!subject) return

    const room = prompt("Enter class room (ex: M.4/1)")
    if (!room) return

    const newClass = {
      subject,
      room,
      color: "bg-green-400"
    }

    setClasses([...classes, newClass])
  }

  return (

    <div className="min-h-screen bg-white flex flex-col">

      <div className="max-w-7xl mx-auto w-full pt-20 px-20">

        <h1 className="text-5xl font-semibold text-gray-800 mb-12">
          Your Classes
        </h1>


        {/* CLASS GRID */}

        <div className="grid grid-cols-3 gap-10">

          {classes.map((item, index) => {

            const roomPath = item.room.replace("/", "-")

            return (

              <Link
                key={index}
                href={`/teacher/classes/${item.subject.toLowerCase()}-${roomPath}`}
              >

                <div
                  className={`${item.color}
                  h-40
                  rounded-2xl
                  flex
                  flex-col
                  items-center
                  justify-center
                  text-white
                  shadow-md
                  hover:scale-105
                  transition
                  cursor-pointer`}
                >

                  <p className="text-2xl font-semibold">
                    {item.subject}
                  </p>

                  <p className="text-sm opacity-90">
                    {item.room}
                  </p>

                </div>

              </Link>

            )

          })}

          {/* CREATE CLASS */}

          <div
            onClick={addClass}
            className="h-40 rounded-2xl border-2 border-dashed border-gray-300 flex items-center justify-center text-gray-500 text-lg cursor-pointer hover:bg-gray-50 transition"
          >
            + Create Class
          </div>

        </div>

      </div>

      {/* Bottom bar */}

      <div className="fixed bottom-0 left-0 w-full h-16 bg-gray-700"></div>

    </div>

  )
}