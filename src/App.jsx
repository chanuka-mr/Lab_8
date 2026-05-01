import Greeting    from './components/Greeting'
import NavBar      from './components/NavBar'
import Footer      from './components/Footer'
import Card        from './components/Card'
import Button      from './components/Button'
import Banner      from './components/Banner'
import Testimonial from './components/Testimonial'
import './components/Card.css'
import './components/Button.css'
import './components/Testimonial.css'

const cards = [
  {
    image:       'https://picsum.photos/seed/alpha/400/200',
    badge:       'New',
    title:       'Wireless Headphones',
    description: 'Premium noise-cancelling headphones with 30-hour battery life.',
    price:       '$129.99',
  },
  {
    image:       'https://picsum.photos/seed/beta/400/200',
    badge:       'Sale',
    title:       'Smart Watch',
    description: 'Track fitness, notifications, and more right from your wrist.',
    price:       '$89.99',
  },
  {
    image:       'https://picsum.photos/seed/gamma/400/200',
    badge:       'Popular',
    title:       'Mechanical Keyboard',
    description: 'RGB backlit mechanical keyboard with tactile switches.',
    price:       '$74.99',
  },
]

const testimonials = [
  {
    quote:  'This platform completely transformed how our team collaborates. Absolutely love it!',
    name:   'Sarah Johnson',
    role:   'Product Manager at TechCorp',
    avatar: 'https://i.pravatar.cc/80?u=sarah',
    stars:  5,
  },
  {
    quote:  'Incredibly intuitive and beautifully designed. My go-to tool every single day.',
    name:   'Mark Lee',
    role:   'Freelance Designer',
    avatar: 'https://i.pravatar.cc/80?u=mark',
    stars:  5,
  },
  {
    quote:  'Customer support is top-notch and the features keep getting better every update.',
    name:   'Priya Patel',
    role:   'Startup Founder',
    avatar: 'https://i.pravatar.cc/80?u=priya',
    stars:  4,
  },
]

function App() {
  return (
    <>
      <NavBar />

      <main className="page-content">
        <Greeting />

        <Banner />

        {/* Cards Section */}
        <section className="cards-section">
          <h2>Featured Products</h2>
          <div className="cards-grid">
            {cards.map((card, i) => (
              <Card key={i} {...card} />
            ))}
          </div>
        </section>

        {/* Button Showcase */}
        <div className="button-showcase">
          <Button label="Get Started"   variant="primary"   size="lg" />
          <Button label="Learn More"    variant="secondary" size="md" />
          <Button label="View Details"  variant="outline"   size="md" />
          <Button label="Small Action"  variant="primary"   size="sm" />
        </div>

        {/* Testimonials Section */}
        <section className="testimonials-section">
          <h2>What Our Customers Say</h2>
          <div className="testimonials-grid">
            {testimonials.map((t, i) => (
              <Testimonial key={i} {...t} />
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </>
  )
}

export default App