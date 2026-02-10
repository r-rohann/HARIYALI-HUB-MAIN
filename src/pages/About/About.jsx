import  { Award, Globe, Users, Star } from 'lucide-react'
import './About.css'

function About() {
  return (
    <div className="about-page">
      <div className="container">
        <div className="about-hero">
          <h1>About Hariyali Hub</h1>
          <p>Bringing nature closer to you with premium quality plants and exceptional service.</p>
        </div>

        <div className="about-content">
          <div className="about-text">
            <h2>Our Story</h2>
            <p>
              Founded with a passion for plants and nature, Hariyali Hub was born from the idea that everyone deserves to have beautiful, healthy plants in their living spaces. We believe that plants not only beautify our homes but also improve our well-being and connection with nature.
            </p>
            <p>
              Our team of plant enthusiasts carefully selects each plant from trusted growers, ensuring that you receive only the healthiest and most beautiful specimens. From low-maintenance succulents to statement-making tropical plants, we have something for every plant parent.
            </p>
          </div>
          <div className="about-image">
            <img src="https://images.unsplash.com/photo-1664438279397-4422f095d786?ixid=M3w3MjUzNDh8MHwxfHNlYXJjaHwxfHxpbmRvb3IlMjBwbGFudHMlMjBwb3R0ZWQlMjBncmVlbiUyMGxlYXZlc3xlbnwwfHx8fDE3NTM0NjExNDd8MA&ixlib=rb-4.1.0&fit=fillmax&h=300&w=400" alt="Our plants" />
          </div>
        </div>

        <div className="values">
          <h2>Why Choose Us?</h2>
          <div className="values-grid">
            <div className="value">
              <Award size={40} />
              <h3>Premium Quality</h3>
              <p>Hand-picked plants from the best nurseries, ensuring healthy and beautiful specimens.</p>
            </div>
            <div className="value">
              <Globe size={40} />
              <h3>Eco-Friendly</h3>
              <p>Sustainable packaging and practices that care for our planet.</p>
            </div>
            <div className="value">
              <Users size={40} />
              <h3>Expert Support</h3>
              <p>Our plant experts are here to help you succeed with your green journey.</p>
            </div>
            <div className="value">
              <Star size={40} />
              <h3>Customer First</h3>
              <p>Your satisfaction is our priority, with easy returns and plant care support.</p>
            </div>
          </div>
        </div>

        <div className="mission">
          <h2>Our Mission</h2>
          <p>
            To make plant parenthood accessible and enjoyable for everyone, while promoting a greener, healthier lifestyle. We're committed to providing not just plants, but the knowledge and support you need to help them thrive.
          </p>
        </div>
      </div>
    </div>
  )
}

export default About
 