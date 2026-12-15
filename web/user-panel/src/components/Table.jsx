function Table({ products }) {
  return (
    <table className="border border-gray-400 w-full max-w-sm text-left">
      <thead className="bg-gray-200">
        <tr>
          <th className="p-2">Product</th>
          <th className="p-2">Price</th>
        </tr>
      </thead>
      <tbody>
        {products.map((item) => (
          <tr key={item.name} className="border-t border-gray-400">
            <td className="p-2">{item.name}</td>
            <td className="p-2">₹{item.price}</td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}

export default Table