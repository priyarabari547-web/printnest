function Input({ label, placeholder }) {
  return (
    <div className="mb-3">
      <label className="block mb-1">{label}</label>
      <input
        className="border border-gray-400 rounded p-2 w-full max-w-sm"
        placeholder={placeholder}
      />
    </div>
  )
}

export default Input