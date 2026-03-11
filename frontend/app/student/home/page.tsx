import Link from "next/link";

export default function StudentHome() {
  return (

    <div className="relative min-h-screen bg-white flex flex-col justify-between overflow-hidden">

      {/* BACKGROUND SHAPE */}

      <div className="absolute top-0 left-0 w-full h-full -z-10">
        <div
          className="absolute w-full h-full bg-gray-100"
          style={{
            clipPath: "polygon(0 0, 70% 0, 100% 55%, 70% 100%, 0 100%)"
          }}
        ></div>
      </div>


      {/* Content */}

      <div className="flex justify-between max-w-7xl mx-auto pt-20 gap-32">

        {/* LEFT */}

        <div>

          <h1 className="text-6xl font-semibold text-gray-800 mb-3">
            Welcome back
          </h1>

          <p className="text-[#3a7ca5] mb-12 text-lg">
            Monday, March 9, 2026
          </p>

          <p className="text-red-500 mb-8 font-medium text-lg">
            classes
          </p>


          {/* CLASS GRID */}

          <div className="grid grid-cols-2 gap-8">

            <Link href="/student/class/math">
              <div className="bg-[#4aa3c7] text-white h-36 w-72 rounded-2xl flex items-center justify-center text-xl shadow-md hover:scale-105 transition cursor-pointer">
                Math
              </div>
            </Link>

            <Link href="/student/class/eng">
              <div className="bg-[#f2c46d] text-white h-36 w-72 rounded-2xl flex items-center justify-center text-xl shadow-md hover:scale-105 transition cursor-pointer">
                Eng
              </div>
            </Link>

            <Link href="/student/class/physic">
              <div className="bg-[#e25555] text-white h-36 w-72 rounded-2xl flex items-center justify-center text-xl shadow-md hover:scale-105 transition cursor-pointer">
                Physic
              </div>
            </Link>

            <Link href="/student/class/social">
              <div className="bg-[#7ccf63] text-white h-36 w-72 rounded-2xl flex items-center justify-center text-xl shadow-md hover:scale-105 transition cursor-pointer">
                Social
              </div>
            </Link>

          </div>

        </div>


        {/* RIGHT */}

        <div className="w-80">

          <h2 className="text-[#3a7ca5] text-xl mb-6">
            Up coming
          </h2>

          <div className="space-y-5">

            <div className="bg-gray-100 p-5 rounded-xl shadow-sm border-l-4 border-red-500 hover:scale-105 transition cursor-pointer">
              แบบทดสอบเก็บคะแนนครั้งที่1
              <p className="text-sm text-[#3a7ca5] mt-2">ในอีก 1 วัน</p>
            </div>

            <div className="bg-gray-100 p-5 rounded-xl shadow-sm border-l-4 border-blue-500 hover:scale-105 transition cursor-pointer">
              วิชาอะไรไม่รู้
              <p className="text-sm text-[#3a7ca5] mt-2">ในอีก 3 วัน</p>
            </div>

            <div className="bg-gray-100 p-5 rounded-xl shadow-sm border-l-4 border-yellow-400 hover:scale-105 transition cursor-pointer">
              ทำแลป
              <p className="text-sm text-[#3a7ca5] mt-2">ในอีก 1 สัปดาห์</p>
            </div>

          </div>

        </div>

      </div>


      {/* Bottom bar */}

      <div className="w-full h-16 bg-gray-700"></div>

    </div>

  );
}