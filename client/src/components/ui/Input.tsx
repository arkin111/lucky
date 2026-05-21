interface InputProps {
  label?: string
  type?: string
  placeholder?: string
  value: string
  onChange: (v: string) => void
  className?: string
}

export default function Input({
  label,
  type = 'text',
  placeholder,
  value,
  onChange,
  className = '',
}: InputProps) {
  return (
    <div className={`flex flex-col gap-1 ${className}`}>
      {label && <label className="text-xs text-mystic-300 font-medium">{label}</label>}
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={e => onChange(e.target.value)}
        className="px-4 py-2.5 rounded-lg bg-mystic-800/60 border border-mystic-500/30 text-white placeholder:text-mystic-400 focus:outline-none focus:border-gold-400/50 focus:ring-1 focus:ring-gold-400/20 transition-all text-sm"
      />
    </div>
  )
}
