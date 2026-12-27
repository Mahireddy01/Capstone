import { createContext, useCallback, useContext, useEffect, useState } from 'react'

const paths = {
  home: 'M3 11l9-8 9 8M5 10v10h5v-6h4v6h5V10',
  book: 'M4 5a2 2 0 012-2h13v16H6a2 2 0 00-2 2zM4 19V5',
  chart: 'M4 20V10M10 20V4M16 20v-7M22 20H2',
  trophy: 'M8 4h8v6a4 4 0 01-8 0zM8 6H4a3 3 0 004 4M16 6h4a3 3 0 01-4 4M12 14v4M8 21h8M9 18h6',
  users: 'M9 11a4 4 0 100-8 4 4 0 000 8zM2 21a7 7 0 0114 0M17 4a4 4 0 010 7M18 14a7 7 0 014 7',
  bell: 'M6 9a6 6 0 0112 0c0 6 2 7 2 8H4c0-1 2-2 2-8M10 21h4',
  check: 'M20 6L9 17l-5-5',
  clock: 'M12 21a9 9 0 100-18 9 9 0 000 18zM12 7v5l3 3',
  logout: 'M9 4H5v16h4M16 8l4 4-4 4M20 12H9',
  moon: 'M20 14A8 8 0 0110 4a8 8 0 1010 10z',
  flag: 'M5 21V4h12l-2 4 2 4H5',
  star: 'M12 3l2.8 5.8 6.2.9-4.5 4.4 1.1 6.2L12 17.3 6.4 20.3l1.1-6.2L3 9.7l6.2-.9z',
}

export const Icon = ({ name, size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"
    strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={paths[name]} /></svg>
)

export const Avatar = ({ name = '?' }) => (
  <span className="avatar" style={{ '--h': [...name].reduce((n, c) => n + c.charCodeAt(0) * 37, 0) % 360 }}>
    {name.trim().charAt(0).toUpperCase()}
  </span>
)

export const Stat = ({ icon, label, value, tone }) => (
  <div className={`stat ${tone}`}>
    <span className="bubble"><Icon name={icon} /></span>
    <div><strong>{value}</strong><small>{label}</small></div>
  </div>
)

export function Ring({ percent, size = 140, label, color = 'var(--accent)' }) {
  const radius = 42
  const length = 2 * Math.PI * radius
  const share = Math.max(0, Math.min(100, percent))
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" className="ring" role="img" aria-label={`${label}: ${Math.round(share)}%`}>
      <circle cx="50" cy="50" r={radius} fill="none" stroke="var(--line)" strokeWidth="10" />
      {share > 0 && <circle cx="50" cy="50" r={radius} fill="none" stroke={color} strokeWidth="10" strokeLinecap="round"
        strokeDasharray={`${(share / 100) * length} ${length}`} transform="rotate(-90 50 50)" />}
      <text x="50" y="50" textAnchor="middle" className="ring-value">{Math.round(share)}%</text>
      <text x="50" y="64" textAnchor="middle" className="ring-label">{label}</text>
    </svg>
  )
}

export const Bars = ({ items }) => (
  <div className="bars">
    {items.map((b) => (
      <div className="bar" key={b.key} title={`${b.label}: ${b.value}%`}>
        <span className="bar-value">{b.value}%</span>
        <div className="bar-track"><div className="bar-fill" style={{ height: `${b.value}%` }} /></div>
        <span className="bar-label">{b.label}</span>
      </div>
    ))}
  </div>
)

export const Empty = ({ icon, children }) => (
  <div className="empty"><Icon name={icon} size={36} /><p>{children}</p></div>
)

export function Modal({ title, children, onClose }) {
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])
  return (
    <div className="overlay" onClick={onClose}>
      <div className="modal" role="dialog" aria-modal="true" aria-label={title} onClick={(e) => e.stopPropagation()}>
        <h3>{title}</h3>
        {children}
      </div>
    </div>
  )
}

const Toast = createContext(() => {})
export const useToast = () => useContext(Toast)

export function ToastProvider({ children }) {
  const [list, setList] = useState([])
  const push = useCallback((text, ok = true) => {
    const id = Date.now() + Math.random()
    setList((l) => [...l, { id, text, ok }])
    setTimeout(() => setList((l) => l.filter((t) => t.id !== id)), 3500)
  }, [])
  return (
    <Toast.Provider value={push}>
      {children}
      <div className="toasts" aria-live="polite">
        {list.map((t) => <div key={t.id} className={`toast ${t.ok ? 'good' : 'bad'}`}>{t.text}</div>)}
      </div>
    </Toast.Provider>
  )
}

export const percentOf = (r) => (r.total ? Math.round((r.score * 100) / r.total) : 0)
