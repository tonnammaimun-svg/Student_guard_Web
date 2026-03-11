"use client"

export default function TeacherClassesPage() {

  const meetings = [
    "meeting 3",
    "meeting 2",
    "meeting 1",
  ]

  const assignments = [
    "problem 1",
    "problem 2",
  ]

  return (

    <div className="min-h-screen bg-[#e2dfd6] pb-20">

      <div className="max-w-7xl mx-auto pt-16 px-10">

        {/* HEADER CLASS */}

        <div className="bg-[#ef5e5e] text-white rounded-[40px] p-10 shadow-lg mb-12">

          <h1 className="text-4xl font-semibold mb-2">
            Physic
          </h1>

          <p className="text-lg">
            คุณครู สุดหล่อ
          </p>

        </div>


        {/* CLASS ROOM */}

        <div className="flex justify-end mb-10">

          <div className="bg-[#f0d38a] px-6 py-2 rounded-xl shadow-md">
            M. 4/1
          </div>

        </div>


        {/* MAIN CONTENT */}

        <div className="grid grid-cols-2 gap-24">

          {/* MEETING */}

          <div>

            <div className="flex items-center justify-between mb-6">

              <h2 className="text-red-500 text-lg">
                meeting
              </h2>

              <button className="bg-[#9ec3df] w-10 h-10 rounded-xl shadow-md flex items-center justify-center text-2xl text-white hover:scale-105 transition">
                +
              </button>

            </div>


            <div className="space-y-6">

              {meetings.map((m, i) => (

                <div
                  key={i}
                  className="bg-gray-100 rounded-2xl p-6 shadow-md relative hover:scale-105 transition cursor-pointer"
                >

                  <div className="absolute left-0 top-4 bottom-4 w-1 bg-red-500 rounded"></div>

                  {m}

                </div>

              ))}

            </div>

          </div>


          {/* ASSIGNMENT */}

          <div>

            <div className="flex items-center justify-between mb-6">

              <h2 className="text-red-500 text-lg">
                assignment
              </h2>

              <button className="bg-[#9ec3df] w-10 h-10 rounded-xl shadow-md flex items-center justify-center text-2xl text-white hover:scale-105 transition">
                +
              </button>

            </div>


            <div className="space-y-6">

              {assignments.map((a, i) => (

                <div
                  key={i}
                  className="bg-gray-100 rounded-2xl p-6 shadow-md relative hover:scale-105 transition cursor-pointer"
                >

                  <div className="absolute left-0 top-4 bottom-4 w-1 bg-red-500 rounded"></div>

                  {a}

                </div>

              ))}

            </div>

          </div>

        </div>

      </div>


      {/* bottom bar */}

      <div className="fixed bottom-0 left-0 w-full h-16 bg-gray-700"></div>

    </div>

  )

}