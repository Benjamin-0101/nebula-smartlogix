import './Input.css';

export default function Input({ label, type = 'text', name, value, onChange, placeholder, required, min, fullWidth = false }) {
  return (
    <div className={`input-group ${fullWidth ? 'input-group--full' : ''}`}>
      {label && <label className="input-label">{label}</label>}
      <input
        className="input-field"
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        min={min}
      />
    </div>
  );
}
