function FormField({ id, label, value, onChange, error, type = 'text', as = 'input', placeholder = '', required = false }) {
  return (
    <div className="form-field">
      <label htmlFor={id}>{label}{required && <span className="required-mark"> *</span>}</label>
      {as === 'textarea' ? (
        <textarea id={id} name={id.replace(/^order-/, '')} rows={4} value={value} onChange={onChange} placeholder={placeholder} aria-invalid={Boolean(error)} aria-describedby={error ? `${id}-error` : undefined} />
      ) : (
        <input id={id} name={id.replace(/^order-/, '')} type={type} value={value} onChange={onChange} placeholder={placeholder} aria-invalid={Boolean(error)} aria-describedby={error ? `${id}-error` : undefined} />
      )}
      {error && <span className="field-error" id={`${id}-error`} role="alert">{error}</span>}
    </div>
  )
}

export default FormField
