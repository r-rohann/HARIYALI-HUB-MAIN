import  { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Filter, ShoppingBag } from 'lucide-react'
import { products } from '../../data/products.js'
import './Products.css'

function Products({ addToCart }) {
  const [filteredProducts, setFilteredProducts] = useState(products)
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [showFilters, setShowFilters] = useState(false)

  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search)
    const category = urlParams.get('category')
    if (category) {
      setSelectedCategory(category)
      filterProducts(category)
    }
  }, [])

  const filterProducts = (category) => {
    if (category === 'all') {
      setFilteredProducts(products)
    } else {
      setFilteredProducts(products.filter(product => product.category === category))
    }
    setSelectedCategory(category)
  }

  return (
    <div className="products-page">
      <div className="container">
        <div className="page-header">
          <h1>Our Plants</h1>
          <button 
            className="filter-toggle"
            onClick={() => setShowFilters(!showFilters)}
          >
            <Filter size={20} /> Filters
          </button>
        </div>

        <div className={`filters ${showFilters ? 'show' : ''}`}>
          <button 
            className={selectedCategory === 'all' ? 'active' : ''}
            onClick={() => filterProducts('all')}
          >
            All Plants
          </button>
          <button 
            className={selectedCategory === 'indoor' ? 'active' : ''}
            onClick={() => filterProducts('indoor')}
          >
            Indoor
          </button>
          <button 
            className={selectedCategory === 'outdoor' ? 'active' : ''}
            onClick={() => filterProducts('outdoor')}
          >
            Outdoor
          </button>
          <button 
            className={selectedCategory === 'flowering' ? 'active' : ''}
            onClick={() => filterProducts('flowering')}
          >
            Flowering
          </button>
        </div>

        <div className="products-grid">
          {filteredProducts.map(product => (
            <div key={product.id} className="product-card">
              <Link to={`/product/${product.id}`}>
                <img src={product.image} alt={product.name} />
              </Link>
              <div className="product-info">
                <h3>{product.name}</h3>
                <p className="price">₹{product.price}</p>
                <div className="product-actions">
                  <Link to={`/product/${product.id}`} className="btn btn-secondary">
                    View Details
                  </Link>
                  <button 
                    className="btn btn-primary"
                    onClick={() => addToCart(product)}
                  >
                    <ShoppingBag size={16} /> Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Products
 