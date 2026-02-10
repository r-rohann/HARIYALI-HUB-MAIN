import  { Link } from 'react-router-dom'
import { ArrowRight, Globe, Home as HomeIcon, Star } from 'lucide-react'
import './Home.css'

function Home() {
  return (
    <div className="home">
      <section className="hero">
        <div className="container">
          <div className="hero-content">
            <h1>Transform Your Space with Premium Plants</h1>
            <p>Discover our carefully curated collection of indoor and outdoor plants that bring life and freshness to your home.</p>
            <Link to="/products" className="btn btn-primary">
              Shop Now <ArrowRight size={20} />
            </Link>
          </div>
          <div className="hero-image">
            <img src="https://images.unsplash.com/photo-1664438279397-4422f095d786?ixid=M3w3MjUzNDh8MHwxfHNlYXJjaHwxfHxpbmRvb3IlMjBwbGFudHMlMjBwb3R0ZWQlMjBncmVlbiUyMGxlYXZlc3xlbnwwfHx8fDE3NTM0NjExNDd8MA&ixlib=rb-4.1.0&fit=fillmax&h=300&w=400" alt="Beautiful plants" />
          </div>
        </div>
      </section>

      <section className="categories">
        <div className="container">
          <h2>Shop by Category</h2>
          <div className="category-grid">
            <Link to="/products?category=indoor" className="category-card">
              <HomeIcon size={40} />
              <h3>Indoor Plants</h3>
              <p>Perfect for your living space</p>
            </Link>
            <Link to="/products?category=outdoor" className="category-card">
              <Globe size={40} />
              <h3>Outdoor Plants</h3>
              <p>Beautiful garden varieties</p>
            </Link>
            <Link to="/products?category=flowering" className="category-card">
              <Star size={40} />
              <h3>Flowering Plants</h3>
              <p>Add color to your space</p>
            </Link>
          </div>
        </div>
      </section>

      <section className="features">
        <div className="container">
          <h2>Why Choose Hariyali Hub?</h2>
          <div className="features-grid">
            <div className="feature">
              <h3>🌱 Premium Quality</h3>
              <p>Hand-picked plants from the best nurseries</p>
            </div>
            <div className="feature">
              <h3>🚚 Fast Delivery</h3>
              <p>Safe packaging and quick delivery to your doorstep</p>
            </div>
            <div className="feature">
              <h3>💚 Expert Care Tips</h3>
              <p>Detailed care instructions with every plant</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home
 