export function CampoInput({
  id,
  label,
  placeholder,
  value,
  onChange,
  ajuda,
  type = 'text',
  required = false,
}) {
  return (
    <div className="campo">
      {ajuda ? (
        <div className="label-com-ajuda">
          <label htmlFor={id}>{label}</label>
          <span className="icone-ajuda" title={ajuda}>
            ?
          </span>
        </div>
      ) : (
        <label htmlFor={id}>{label}</label>
      )}

      <input
        id={id}
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        required={required}
      />
    </div>
  )
}