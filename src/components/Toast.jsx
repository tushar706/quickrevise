import { createContext, useContext, useState, useCallback } from 'react'

const Ctx = createContext(null)

export function ToastProvider({ children }) {
  const [list, setList] = useState([])

  const push = useCallback((msg, icon = 'bi-info-circle', color = '#3b82f6') => {
    const id = Date.now() + Math.random()
    setList(p => [...p, { id, msg, icon, color }])
    setTimeout(() => setList(p => p.filter(x => x.id !== id)), 3000)
  }, [])

  return (
    <Ctx.Provider value={push}>
      {children}
      <div className="toast-stack">
        {list.map(t => (
          <div key={t.id} className="toast-item">
            <i className={`bi ${t.icon}`} style={{ color: t.color }} />
            {t.msg}
          </div>
        ))}
      </div>
    </Ctx.Provider>
  )
}

export const useToast = () => useContext(Ctx)
