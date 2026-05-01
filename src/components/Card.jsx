import './Card.css'

function Card({ image, badge, title, description, price }) {
  return (
    <div className="card">
      <img
        className="card-image"
        src={image || 'https://picsum.photos/seed/react/400/200'}
        alt={title || 'Product'}
      />
      <div className="card-body">
        {badge && <span className="card-badge">{badge}</span>}
        <h3 className="card-title">{title || 'Product Title'}</h3>
        <p className="card-description">
          {description || 'A short description of this amazing product or service.'}
        </p>
        {price && <span className="card-price">{price}</span>}
      </div>
    </div>
  )
}

export default Card