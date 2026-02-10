import  { useParams, useNavigate } from 'react-router-dom'
import { ArrowLeft, ShoppingBag, Info, Star } from 'lucide-react'
import { products } from '../../data/products.js'
import './ProductDetails.css'

function ProductDetails({ addToCart }) {
  const { id } = useParams()
  const navigate = useNavigate()
  const product = products.find(p => p.id === parseInt(id))

  if (!product) {
    return (
      <div className="container" style={{ padding: '2rem 0', textAlign: 'center' }}>
        <h2>Product not found</h2>
        <button onClick={() => navigate('/products')} className="btn btn-primary">
          Back to Products
        </button>
      </div>
    )
  }

  return (
    <div className="product-details">
      <div className="container">
        <button onClick={() => navigate(-1)} className="back-btn">
          <ArrowLeft size={20} /> Back
        </button>

        <div className="product-detail-content">
          <div className="product-image">
            <img src={product.image} alt={product.name} />
          </div>
          
          <div className="product-info">
            <h1>{product.name}</h1>
            <div className="price">₹{product.price}</div>
            
            <div className="category-badge">
              {product.category}
            </div>
            
            <div className="description">
              <p>{product.description}</p>
            </div>
            
            <div className="care-info">
              <h3><Info size={20} /> Care Instructions</h3>
              <p>{product.care}</p>
            </div>
            
            <div className="size-info">
              <h3><Star size={20} /> Size</h3>
              <p>{product.size}</p>
            </div>
            
            <button 
              className="btn btn-primary add-to-cart-btn"
              onClick={() => addToCart(product)}
            >
              <ShoppingBag size={20} /> Add to Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProductDetails
 