"use client"

import { useState } from "react"

export default function AssignmentPage() {

  const [tab, setTab] = useState("all")

  const allWork = [
    { title: "แบบทดสอบที่ 1", color: "bg-red-100" },
    { title: "สอบเก็บคะแนน", color: "bg-blue-100" },
    { title: "vocab 4", color: "bg-yellow-100" },
    { title: "ใบงานที่ 1.1", color: "bg-green-100" },
    { title: "แบบทดสอบหลังเรียน", color: "bg-red-100" },
    { title: "vocab 3", color: "bg-yellow-100" },
    { title: "Homework Chapter 2", color: "bg-blue-100" },
    { title: "Worksheet Physics", color: "bg-red-100" },
  ]

  const submitted = [
    { title: "CALCULUS 1", color: "bg-yellow-100" },
    { title: "sentence", color: "bg-blue-100" },
    { title: "Momentum", color: "bg-red-100" },
    { title: "geometry", color: "bg-red-100" },
    { title: "real number", color: "bg-yellow-100" },
    { title: "Basic social", color: "bg-green-100" },
  ]

  const checked = [
    { title: "แบบทดสอบก่อนเรียน", color: "bg-purple-100" },
    { title: "ใบงานที่ 2", color: "bg-blue-100" },
    { title: "vocab 1", color: "bg-yellow-100" },
    { title: "สอบเก็บคะแนน", color: "bg-blue-100" },
    { title: "ใบงานที่1", color: "bg-green-100" },
    { title: "vocab 2", color: "bg-yellow-100" },
  ]

  let data = allWork
  if (tab === "submitted") data = submitted
  if (tab === "checked") data = checked
  

  return (
    

    <div className="min-h-screen bg-white flex flex-col justify-between">

      {/* PAGE CONTENT */}

      <div className="max-w-6xl mx-auto px-20 pt-20">

        {/* TITLE */}

        <h1 className="text-5xl font-semibold text-gray-800 mb-16">
          Assignment
        </h1>


        {/* Tabs */}

        <div className="flex gap-14 mb-20 text-xl">

          <button
            onClick={() => setTab("all")}
            className={`transition ${
              tab === "all"
                ? "text-blue-500 font-semibold"
                : "text-gray-500 hover:text-gray-800"
            }`}
          >
            งานทั้งหมด
          </button>

          <button
            onClick={() => setTab("submitted")}
            className={`transition ${
              tab === "submitted"
                ? "text-blue-500 font-semibold"
                : "text-gray-500 hover:text-gray-800"
            }`}
          >
            ส่งแล้ว
          </button>

          <button
            onClick={() => setTab("checked")}
            className={`transition ${
              tab === "checked"
                ? "text-blue-500 font-semibold"
                : "text-gray-500 hover:text-gray-800"
            }`}
          >
            ตรวจแล้ว
          </button>

        </div>


        {/* Cards */}

        <div className="grid grid-cols-3 gap-x-14 gap-y-12">

          {data.map((item, index) => (

            <div
              key={index}
              className={`${item.color}
              w-[320px]
              h-[110px]
              rounded-[28px]
              shadow-[0_8px_20px_rgba(0,0,0,0.15)]
              flex
              items-center
              justify-center
              relative
              cursor-pointer
              transition-all
              duration-300
              hover:-translate-y-1
              hover:shadow-[0_14px_30px_rgba(0,0,0,0.2)]`}
            >

              {/* LEFT COLOR BAR */}

              <div className="absolute left-0 top-6 bottom-6 w-[6px] bg-red-500 rounded"></div>

              <p className="text-[17px] text-gray-700 font-medium">
                {item.title}
              </p>

            </div>

          ))}

        </div>

      </div>


      {/* FOOTER BAR */}

      <div className="w-full h-16 bg-gray-700"></div>

    </div>
  )
}