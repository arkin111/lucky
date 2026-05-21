import { create } from 'zustand'

interface User {
  id: string
  name: string
  email: string
  avatar?: string
  isPremium: boolean
}

interface AppState {
  user: User | null
  isLoggedIn: boolean
  setUser: (user: User | null) => void
  logout: () => void
  theme: 'dark' | 'light'
}

export const useStore = create<AppState>(set => ({
  user: null,
  isLoggedIn: false,
  setUser: (user) => set({ user, isLoggedIn: !!user }),
  logout: () => {
    localStorage.removeItem('token')
    set({ user: null, isLoggedIn: false })
  },
  theme: 'dark',
}))
