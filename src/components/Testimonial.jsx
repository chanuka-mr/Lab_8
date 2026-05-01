import './Testimonial.css'

function Testimonial({ quote, name, role, avatar, stars = 5 }) {
  return (
    <div className="testimonial">
      <span className="testimonial-quote-icon">"</span>
      <div className="testimonial-stars">{'★'.repeat(stars)}</div>
      <p className="testimonial-text">
        "{quote || 'This service is absolutely amazing! It changed the way I work completely.'}"
      </p>
      <div className="testimonial-author">
        <img
          className="testimonial-avatar"
          src={avatar || 'https://i.pravatar.cc/80?u=john'}
          alt={name || 'Customer'}
        />
        <div>
          <div className="testimonial-name">{name || 'John Doe'}</div>
          <div className="testimonial-role">{role || 'Happy Customer'}</div>
        </div>
      </div>
    </div>
  )
}

export default Testimonial