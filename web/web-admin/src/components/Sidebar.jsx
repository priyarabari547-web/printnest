function Sidebar() {
  const links = ['Dashboard', 'Products', 'Orders', 'Custom Requests', 'Reviews', 'Content & FAQ', 'Settings']

  return (
      <aside className="bg-gray-800 text-white w-40 md:w-56 min-h-screen p-4">
      <h2 className="text-xl font-bold mb-6">PrintNest Admin</h2>
      <ul>
        {links.map((link) => (
          <li key={link} className="p-2 rounded hover:bg-gray-700 cursor-pointer">
            {link}
          </li>
        ))}
      </ul>
    </aside>
  )
}

export default Sidebar