interface ButtonProps {
  children: React.ReactNode
  variant?: 'gold' | 'mystic' | 'outline' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
  className?: string
  onClick?: () => void
  disabled?: boolean
}

export default function Button({
  children,
  variant = 'mystic',
  size = 'md',
  className = '',
  onClick,
  disabled,
}: ButtonProps) {
  const base = 'font-medium rounded-full transition-all duration-300 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed'

  const variants = {
    gold: 'bg-gradient-to-r from-gold-500 to-gold-400 text-mystic-900 hover:opacity-90 shadow-lg shadow-gold-500/20',
    mystic: 'bg-mystic-500/30 text-mystic-100 border border-mystic-400/20 hover:bg-mystic-500/50 hover:border-mystic-400/40',
    outline: 'border border-gold-400/30 text-gold-300 hover:bg-gold-500/10',
    ghost: 'text-mystic-200 hover:text-gold-300 hover:bg-mystic-500/15',
  }

  const sizes = {
    sm: 'px-3 py-1.5 text-xs',
    md: 'px-5 py-2.5 text-sm',
    lg: 'px-8 py-3.5 text-base',
  }

  return (
    <button
      className={`${base} ${variants[variant]} ${sizes[size]} ${className}`}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  )
}
