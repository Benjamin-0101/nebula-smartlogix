import './Badge.css';

export default function Badge({ variant = 'neutral', size = 'sm', children }) {
  return (
    <span className={`badge badge--${variant} badge--${size}`}>
      {children}
    </span>
  );
}
