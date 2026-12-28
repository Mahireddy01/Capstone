function Field({ label, error, children }) {
  return (
    <div style={{ margin: 8 }}>
      <label>{label}: {children}</label>
      {error && <div style={{ color: 'red' }}>{error}</div>}
    </div>
  )
}

export default Field
