import { ReactNode } from 'react'

interface GlassPanelProps {
  children: ReactNode
  className?: string
  glow?: boolean
  onClick?: () => void
}

export default function GlassPanel({ children, className = '', glow, onClick }: GlassPanelProps) {
  return (
    <div
      className={`glass ${glow ? 'glow' : ''} ${className}`}
      onClick={onClick}
    >
      {children}
    </div>
  )
}
