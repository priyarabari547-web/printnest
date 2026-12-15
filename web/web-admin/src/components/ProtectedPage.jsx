import { getToken } from '../auth'

function ProtectedPage({ children }) {
  if (!getToken()) {
    return <p className="p-4">Please log in to see this page.</p>
  }
  return children
}

export default ProtectedPage