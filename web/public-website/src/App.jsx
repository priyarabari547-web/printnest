import Header from './components/Header'
import Footer from './components/Footer'
import Button from './components/Button'
import Input from './components/Input'
import Table from './components/Table'
import { useState, useEffect } from 'react'
import { getData } from './api'
import Popup from './components/Popup'
function App() {
  const [open, setOpen] = useState(false)
  const [status, setStatus] = useState('checking...')

useEffect(() => {
  getData('/api/health')
    .then((data) => setStatus(data.status))
    .catch(() => setStatus('not connected'))
}, [])
  const products = [
    { name: 'Phone Stand', price: 199 },
    { name: 'Keychain', price: 99 },
    {name:'Laptop Case', price:350}
  ]
  return (
    <div>
      <Header />
      <p className="p-4">Welcome to PrintNest</p>
      <p className="px-4 pb-4">Backend status: {status}</p>
      <div className="px-4 pb-4 flex gap-2">
        <Button text="View Products" />
        <Button text="Custom Request" />
        <Button text="Contact Us" onClick={() => setOpen(true)} />
      </div>

      <div className="p-4">
        <Input label="Name" placeholder="Enter your name" />
        <Input label="Email" placeholder="Enter Email ID"></Input>
      </div>

      <div className="p-4">
        <Table products={products} />
      </div>

      {open && <Popup message="We will contact you soon!" onClose={() => setOpen(false)} />}
      <Footer />
    </div>
  )
}

export default App