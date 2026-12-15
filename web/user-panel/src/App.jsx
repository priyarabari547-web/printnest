import Header from './components/Header'
import Footer from './components/Footer'
import ProtectedPage from './components/ProtectedPage'
import Button from './components/Button'
import { saveToken, removeToken } from './auth'

function App() {
  return (
    <div>
      <Header />
      <div className="p-4 flex gap-2">
        <Button text="Fake Login" onClick={() => { saveToken('abc123'); window.location.reload() }} />
        <Button text="Logout" onClick={() => { removeToken(); window.location.reload() }} />
      </div>
      <ProtectedPage>
        <p className="p-4">Secret page: you are logged in!</p>
      </ProtectedPage>
      <Footer />
    </div>
  )
}

export default App