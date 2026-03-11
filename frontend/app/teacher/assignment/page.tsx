"use client"

export default function TeacherAssignment() {

  const students = [
    "นาย ก","นาย ข","นาย ค","นาย ง",
    "นาย a","นาย b","นาย c","นาย d",
    "นาย จ","นาย w","นาย t","นาย g"
  ]

  return (

    <div className="min-h-screen bg-[#e2dfd6] flex flex-col">

      <div className="max-w-7xl mx-auto w-full pt-20 px-20">

        {/* HEADER */}

        <div className="bg-[#ef5e5e] text-white rounded-[40px] p-10 shadow-lg mb-10">

          <h1 className="text-4xl font-semibold mb-2">
            Physic
          </h1>

          <p className="text-lg">
            คุณครู สุดหล่อ
          </p>

        </div>


        {/* ROOM */}

        <div className="flex justify-end mb-10">

          <div className="bg-[#f0d38a] px-6 py-2 rounded-xl shadow-md">
            M. 4/1
          </div>

        </div>


        {/* TITLE */}

        <p className="text-red-500 text-lg mb-8">
          assignment
        </p>


        {/* STUDENT GRID */}

        <div className="grid grid-cols-4 gap-8">

          {students.map((name, index) => (

            <div
              key={index}
              className="bg-gray-100 rounded-2xl p-6 shadow-md relative hover:scale-105 transition cursor-pointer"
            >

              <div className="absolute left-0 top-4 bottom-4 w-1 bg-red-500 rounded"></div>

              <p className="text-center">
                {name}
              </p>

            </div>

          ))}

        </div>

      </div>


      {/* Bottom bar */}

      <div className="fixed bottom-0 left-0 w-full h-16 bg-gray-700"></div>

    </div>

  )
}