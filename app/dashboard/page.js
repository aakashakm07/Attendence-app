export default function DashboardPage() {
  const employees = [
    { id: 1, name: "Aakash", status: "Present" },
    { id: 2, name: "Rahul", status: "Absent" },
  ]

  return (
    <div>
      <aside>
        <h3>Projects</h3>
        <h3>Employee</h3>
        <h3>employee Status</h3>

      </aside>
      <h1 className="text-3xl font-bold">Dashboard - Attendance</h1>
      <table className="w-full border mt-4">
        <thead className="bg-gray-200">
          <tr>
            <th className="p-2 border">ID</th>
            <th className="p-2 border">Name</th>
            <th className="p-2 border">Status</th>
          </tr>
        </thead>
        <tbody>
          {employees.map(emp => (
            <tr key={emp.id}>
              <td className="p-2 border">{emp.id}</td>
              <td className="p-2 border">{emp.name}</td>
              <td className="p-2 border">{emp.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
