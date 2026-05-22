import './Button.css';

export default function Button({ variant = 'primary', size = 'md', fullWidth = false, type = 'button', disabled = false, onClick, children }) {
  return (
    <button
      type={type}
      className={`btn btn--${variant} btn--${size} ${fullWidth ? 'btn--full' : ''}`}
      disabled={disabled}
      onClick={onClick}
    >
      {children}
    </button>
  );
}
