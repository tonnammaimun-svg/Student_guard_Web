export default function ClassPage({ params }: any) {

  const id = params.id;

  const classColors: any = {
    math: "bg-yellow-400",
    eng: "bg-blue-400",
    physic: "bg-red-400",
    social: "bg-green-400"
  };

  const color = classColors[id] || "bg-gray-400";

  return (

    <div className="min-h-screen bg-[#e2dfd6] p-20">

      {/* header */}

      <div className={`${color} text-white p-10 rounded-3xl mb-16 shadow-lg`}>

        <h1 className="text-4xl font-bold">
          {id}
        </h1>

        <p className="mt-2">
          Teacher
        </p>

      </div>

      {/* content */}

      <div className="grid grid-cols-2 gap-20">

        <div>

          <h2 className="text-red-500 text-xl mb-6">
            meeting
          </h2>

          <div className="space-y-4">

            <div className="bg-white p-6 rounded-xl shadow">
              meeting 1
            </div>

            <div className="bg-white p-6 rounded-xl shadow">
              meeting 2
            </div>

          </div>

        </div>

        <div>

          <h2 className="text-red-500 text-xl mb-6">
            assignment
          </h2>

          <div className="space-y-4">

            <div className="bg-white p-6 rounded-xl shadow">
              test 1
            </div>

            <div className="bg-white p-6 rounded-xl shadow">
              test 2
            </div>

          </div>

        </div>

      </div>

    </div>
  );
}