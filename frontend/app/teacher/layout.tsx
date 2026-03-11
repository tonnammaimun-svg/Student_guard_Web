import TeacherNavbar from "../components/TeacherNavbar"

export default function TeacherLayout({
  children,
}: {
  children: React.ReactNode
}) {

  return (

    <div>

      <TeacherNavbar />

      {children}

    </div>

  )

}