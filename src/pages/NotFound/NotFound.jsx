import  { Link } from 'react-router-dom'
import { Home, ArrowLeft } from 'lucide-react'
import './NotFound.css'

function NotFound() {
  return (
    <div className="not-found-page">
      <div className="container">
        <div className="not-found-content">
          <div className="not-found-image">
            🌿
          </div>
          <h1>404</h1>
          <h2>Page Not Found</h2>
          <p>Sorry, the page you're looking for doesn't exist. It might have been moved or deleted.</p>
          
          <div className="not-found-actions">
            <Link to="/" className="btn btn-primary">
              <Home size={20} /> Go to Home
            </Link>
            <button onClick={() => window.history.back()} className="btn btn-secondary">
              <ArrowLeft size={20} /> Go Back
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default NotFound
 