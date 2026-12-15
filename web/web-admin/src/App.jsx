import { useState } from 'react'
import Sidebar from './components/Sidebar'
import Topbar from './components/Topbar'
import ProductForm from './components/ProductForm'
import ConfirmPopup from './components/ConfirmPopup'

function App() {
  const [confirmOpen, setConfirmOpen] = useState(false)

  return (
    <div className="flex">
      <Sidebar />
      <div className="flex-1 bg-gray-100">
        <Topbar title="Products" />
        <div className="p-2 md:p-4">
          <ProductForm onSave={() => setConfirmOpen(true)} />
        </div>
      </div>
      {confirmOpen && (
        <ConfirmPopup
          message="Are you sure?"
          onYes={() => setConfirmOpen(false)}
          onNo={() => setConfirmOpen(false)}
        />
      )}
    </div>
  )
}

export default App