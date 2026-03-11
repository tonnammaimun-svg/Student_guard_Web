import Navbar from "../components/Navbar"

export default function StudentLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (

    <div>

      {/* NAVBAR ของ STUDENT */}

      <Navbar />

      {children}

    </div>

  )
}