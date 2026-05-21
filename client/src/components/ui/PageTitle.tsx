export default function PageTitle({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <div className="text-center">
      <h1 className="text-4xl font-bold gradient-text mb-2 font-serif">{title}</h1>
      {subtitle && <p className="text-mystic-400 text-sm">{subtitle}</p>}
    </div>
  )
}
