import { createContext, useContext, useState, ReactNode } from 'react'

interface AppContextType {
  context: string
  setContext: (c: string) => void
  page: string
  setPage: (p: string) => void
}

const AppContext = createContext<AppContextType>({
  context: 'eduzz',
  setContext: () => {},
  page: 'home',
  setPage: () => {},
})

export function AppProvider({ children }: { children: ReactNode }) {
  const [context, setContext] = useState('eduzz')
  const [page, setPage] = useState('home')

  return (
    <AppContext.Provider value={{ context, setContext, page, setPage }}>
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  return useContext(AppContext)
}
