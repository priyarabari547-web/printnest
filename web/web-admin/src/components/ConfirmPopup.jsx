function ConfirmPopup({ message, onYes, onNo }) {
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center">
      <div className="bg-white p-6 rounded">
        <p className="mb-4">{message}</p>
        <div className="flex gap-2">
          <button className="bg-red-600 text-white px-4 py-2 rounded" onClick={onYes}>
            Yes
          </button>
          <button className="bg-gray-300 px-4 py-2 rounded" onClick={onNo}>
            No
          </button>
        </div>
      </div>
    </div>
  )
}

export default ConfirmPopup