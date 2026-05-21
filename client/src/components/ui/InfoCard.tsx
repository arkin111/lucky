import { type LucideIcon } from 'lucide-react'
import GlassPanel from './GlassPanel'

interface InfoCardProps {
  icon: LucideIcon
  label: string
  children: React.ReactNode
  color?: string
  bg?: string
  className?: string
}

export default function InfoCard({ icon: Icon, label, children, color = 'text-gold-400', bg = 'bg-mystic-500/5', className = '' }: InfoCardProps) {
  return (
    <GlassPanel className={`p-5 ${className}`}>
      <div className="flex items-center gap-3 mb-3">
        <div className={`w-10 h-10 rounded-xl ${bg} flex items-center justify-center`}>
          <Icon className={`w-5 h-5 ${color}`} />
        </div>
        <h4 className="text-white font-bold text-sm">{label}</h4>
      </div>
      <div className="text-mystic-300 text-xs leading-relaxed">{children}</div>
    </GlassPanel>
  )
}
