


import { employees, shifts } from "../data/mockData";

export default function AdminDashboard() {
  // Calculate some stats
  const totalEmployees = employees.length;
  const openShifts = shifts.filter(s => !s.assignedTo).length;

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 p-6 md:p-12">
      {/* Header */}
      <header className="mb-8 flex flex-col md:flex-row md:justify-between md:items-center">
        <h1 className="text-3xl font-bold text-gray-800 dark:text-gray-100 mb-4 md:mb-0">
          Admin Dashboard
        </h1>
        <div className="flex gap-6 text-gray-700 dark:text-gray-300">
          <p>Total Employees: {totalEmployees}</p>
          <p>Open Shifts: {openShifts}</p>
        </div>
      </header>

      {/* Employees Section */}
      <section className="mb-8">
        <h2 className="text-xl font-semibold text-gray-700 dark:text-gray-200 mb-4">
          Employees
        </h2>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {employees.map(emp => (
            <div key={emp.id} className="bg-white dark:bg-gray-800 shadow-md rounded-xl p-6 hover:shadow-lg transition">
              <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-100 mb-2">
                {emp.name}
              </h3>
              <p className="text-gray-600 dark:text-gray-300">Role: {emp.role}</p>
              <p className="text-gray-600 dark:text-gray-300">Department: {emp.department || "N/A"}</p>
              <p className="text-gray-600 dark:text-gray-300">Contact: {emp.contact || "N/A"}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Shifts Section */}
      <section>
        <h2 className="text-xl font-semibold text-gray-700 dark:text-gray-200 mb-4">
          Shifts
        </h2>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {shifts.map(shift => (
            <div key={shift.id} className="bg-white dark:bg-gray-800 shadow-md rounded-xl p-6 hover:shadow-lg transition">
              <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-100 mb-2">
                {shift.title}
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                Time: {shift.start} - {shift.end}
              </p>
              <p className="text-gray-600 dark:text-gray-300">
                Assigned To: {shift.assignedTo ? employees.find(e => e.id === shift.assignedTo)?.name || shift.assignedTo : "Unassigned"}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
