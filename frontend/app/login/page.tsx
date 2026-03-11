import Image from "next/image";
export default function LoginPage() {
  return (

    <div className="min-h-screen bg-[#e2dfd6]">

      {/* Header */}
      <div className="bg-[#e7c77d] p-4 shadow-md">

        <div className="bg-white rounded-xl px-6 py-2 shadow w-fit flex items-center gap-3">

  <Image
    src="/logotrue.jpg"
    alt="logo"
    width={40}
    height={40}
  />

  <span className="font-semibold text-gray-700">
    Students <span className="text-red-500">guard</span>
  </span>

</div>

      </div>


      {/* Main */}
     <div className="flex justify-center items-center gap-32 mt-24">

        {/* Logo Box */}
        <div className="bg-white w-[280px] h-[280px] rounded-3xl shadow-xl flex items-center justify-center">

          <Image
  src="/logotrue.jpg"
  alt="logo"
  width={180}
  height={180}
/>

        </div>


        {/* Login Card */}
        <div className="bg-white w-[440px] rounded-2xl shadow-xl overflow-hidden">

          {/* Title */}
          <div className="bg-[#f24d4d] text-white text-center text-3xl py-4 font-semibold">
            Login
          </div>


          <div className="p-10 space-y-6">

            {/* Email */}
            <div>

              <p className="text-sm mb-2">
                Email
              </p>

              <input
                className="w-full bg-gray-300 rounded-full p-3 outline-none"
              />

            </div>


            {/* Password */}
            <div>

              <p className="text-sm mb-2">
                Password
              </p>

              <input
                type="password"
                className="w-full bg-gray-300 rounded-full p-3 outline-none"
              />

            </div>


            {/* Button */}
            <button className="w-full bg-[#69b3cf] text-white text-xl py-3 rounded-full shadow-md">

              Login

            </button>

          </div>

        </div>

      </div>
{/* Bottom Bar */}
<div className="fixed bottom-0 left-0 w-full h-16 bg-black"></div>
    </div>

  )
}