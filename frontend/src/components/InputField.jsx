
import './InputField.css'

function InputField({
  label,
  type = 'text',
  name,
  value,
  onChange,
  placeholder,
  required = false,
  error,
  disabled = false,
}) {
  return (
    <div className="input-group">
      <label htmlFor={name} className="input-label">
        {label}
      </label>

      <input
        id={name}
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        disabled={disabled}
        className={`input-field ${error ? 'input-error' : ''}`}
      />

      {error && <p className="input-error-text">{error}</p>}
    </div>
  )
}

export default InputField
