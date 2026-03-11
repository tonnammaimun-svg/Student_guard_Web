import Link from "next/link"

export default function ClassesPage() {

  const classes = [
    { name: "PHY", color: "bg-[#e25555]", link: "phy" },
    { name: "MATH", color: "bg-[#4aa3c7]", link: "math" },
    { name: "ENG", color: "bg-[#f2c46d]", link: "eng" },
    { name: "SOCIAL", color: "bg-[#7ccf63]", link: "social" },
    { name: "THAI", color: "bg-[#f48b3c]", link: "thai" },
    { name: "MUSIC", color: "bg-[#b889e6]", link: "music" },
  ]

  return (

    <div className="min-h-screen bg-white flex flex-col justify-between">
        

      {/* CONTENT */}

      <div className="max-w-[1400px] mx-auto px-24 pt-20">

        {/* TITLE */}

        <h1 className="text-5xl font-semibold text-gray-800 mb-16">
          Classes
        </h1>


        {/* CLASS GRID */}

        <div className="grid grid-cols-3 gap-16">

          {classes.map((item, index) => (

            <Link
              key={index}
              href={`/student/class/${item.link}`}
            >

              <div
  className={`${item.color}
  w-80
  h-40
  rounded-3xl
  shadow-lg
  flex
  items-center
  justify-center
  text-white
  text-2xl
  font-semibold
  cursor-pointer
  hover:scale-105
  hover:shadow-2xl
  transition-all duration-300`}
>

                {item.name}

              </div>

            </Link>

          ))}

        </div>

      </div>


      {/* FOOTER BAR */}

      <div className="fixed bottom-0 left-0 w-full h-16 bg-gray-700"></div>

    </div>
  )
}