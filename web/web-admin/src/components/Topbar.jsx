function Topbar({ title }) {
  return (
    <div className="bg-white shadow p-4 flex justify-between items-center gap-4">
      <h1 className="text-lg md:text-xl font-bold">{title}</h1>
      <span className="text-gray-600">Admin</span>
    </div>
  )
}

export default Topbar