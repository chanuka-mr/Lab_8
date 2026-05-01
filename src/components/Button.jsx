import './Button.css'

/**
 * Button component
 * @param {string} label   - Button text
 * @param {'primary'|'secondary'|'outline'} variant
 * @param {'sm'|'md'|'lg'} size
 * @param {function} onClick
 */
function Button({ label = 'Button', variant = 'primary', size = 'md', onClick }) {
  return (
    <button
      className={`btn btn-${variant} btn-${size}`}
      onClick={onClick}
    >
      {label}
    </button>
  )
}

export default Button