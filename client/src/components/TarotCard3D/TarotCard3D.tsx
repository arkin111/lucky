import { Sparkles, Moon, Star, Sun } from 'lucide-react'
import type { TarotCard } from '../../data/tarotData'

interface Props {
  card?: TarotCard | null
  isReversed?: boolean
  isFlipped?: boolean
  isFlipping?: boolean
  position?: string
  positionDesc?: string
  size?: 'sm' | 'md' | 'lg'
  onClick?: () => void
  showDetail?: boolean
}

export default function TarotCard3D({
  card, isReversed, isFlipped, isFlipping, position, positionDesc, size = 'md', onClick, showDetail,
}: Props) {
  const sizeMap = { sm: 'w-24 h-36', md: 'w-44 h-64', lg: 'w-56 h-80' }
  const textSizeMap = { sm: 'text-[9px]', md: 'text-xs', lg: 'text-sm' }

  return (
    <div className="flex flex-col items-center gap-2">
      {position && (
        <div className="text-center mb-2">
          <div className="text-[10px] text-gold-400 font-medium uppercase tracking-wider">{position}</div>
          {positionDesc && <div className="text-[9px] text-mystic-500 mt-0.5">{positionDesc}</div>}
        </div>
      )}

      <div
        className={`${sizeMap[size]} rounded-2xl cursor-pointer transition-all duration-700 preserve-3d relative
          ${isFlipping ? 'animate-pulse-glow scale-95' : 'hover:scale-105'}
          ${!card ? 'bg-gradient-to-br from-mystic-500/40 to-mystic-700/60 border-2 border-mystic-400/20' : ''}
        `}
        style={{ perspective: '1000px' }}
        onClick={onClick}
      >
        {/* Card Inner */}
        <div
          className="relative w-full h-full transition-transform duration-700"
          style={{
            transformStyle: 'preserve-3d',
            transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
          }}
        >
          {/* Front (Card Back) */}
          <div
            className="absolute inset-0 rounded-2xl overflow-hidden"
            style={{ backfaceVisibility: 'hidden' }}
          >
            <div className="w-full h-full rounded-2xl bg-gradient-to-br from-mystic-600 via-mystic-700 to-mystic-900 border-2 border-mystic-400/30 flex items-center justify-center">
              {/* Card back design */}
              <div className="w-[85%] h-[90%] rounded-xl border border-gold-400/20 flex items-center justify-center relative overflow-hidden">
                {/* Inner ornate border */}
                <div className="absolute inset-2 rounded-lg border border-gold-400/15" />
                <div className="absolute inset-4 rounded-md border border-gold-400/10" />

                {/* Stars decoration */}
                <Star className="absolute top-4 left-4 w-3 h-3 text-gold-400/40" />
                <Star className="absolute top-4 right-4 w-2 h-2 text-gold-400/30" />
                <Star className="absolute bottom-4 left-4 w-2 h-2 text-gold-400/30" />
                <Star className="absolute bottom-4 right-4 w-3 h-3 text-gold-400/40" />
                <Moon className="absolute top-1/2 left-3 w-3 h-3 text-gold-400/20 -translate-y-1/2" />
                <Sun className="absolute top-1/2 right-3 w-3 h-3 text-gold-400/20 -translate-y-1/2" />

                {/* Center diamond */}
                <div className="w-12 h-12 rotate-45 border border-gold-400/25 flex items-center justify-center">
                  <div className="-rotate-45">
                    <Sparkles className="w-6 h-6 text-gold-400/50" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Back (Card Face) */}
          <div
            className="absolute inset-0 rounded-2xl overflow-hidden"
            style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
          >
            {card ? (
              <div className={`w-full h-full glass border-gold-400/30 flex flex-col ${size === 'sm' ? 'p-2' : 'p-3'}`}>
                {/* Card header */}
                <div className="text-center border-b border-gold-400/15 pb-2 mb-2">
                  <div className={`font-bold text-gold-300 ${size === 'sm' ? 'text-[10px]' : size === 'md' ? 'text-sm' : 'text-lg'}`}
                    style={{ fontFamily: 'Georgia, serif' }}>
                    {card.name}
                  </div>
                  <div className={`text-mystic-500 ${size === 'sm' ? 'text-[7px]' : 'text-[9px]'}`}>
                    {card.nameEn} {card.arcana === 'major' ? `· ${card.number}` : ''}
                  </div>
                </div>

                {/* Card content */}
                {showDetail && size !== 'sm' ? (
                  <div className={`flex-1 overflow-y-auto space-y-2 ${textSizeMap[size]}`}>
                    <div className="flex flex-wrap gap-1">
                      <span className="px-1.5 py-0.5 rounded-full bg-mystic-500/20 text-mystic-300 text-[9px]">{card.element}</span>
                      {card.planet && <span className="px-1.5 py-0.5 rounded-full bg-mystic-500/20 text-mystic-300 text-[9px]">{card.planet}</span>}
                      {card.zodiac && <span className="px-1.5 py-0.5 rounded-full bg-mystic-500/20 text-mystic-300 text-[9px]">{card.zodiac}</span>}
                    </div>

                    <p className="text-mystic-200 leading-relaxed">{isReversed ? card.reversed : card.upright}</p>

                    {size === 'lg' && (
                      <>
                        <div className="pt-2 border-t border-mystic-500/20">
                          <div className="text-rose-400 font-medium text-[10px] mb-1">💕 爱情</div>
                          <p className="text-mystic-300">{card.love}</p>
                        </div>
                        <div>
                          <div className="text-cosmic-400 font-medium text-[10px] mb-1">💼 事业</div>
                          <p className="text-mystic-300">{card.career}</p>
                        </div>
                        <div>
                          <div className="text-gold-400 font-medium text-[10px] mb-1">💡 建议</div>
                          <p className="text-mystic-300">{card.advice}</p>
                        </div>
                      </>
                    )}
                  </div>
                ) : (
                  <div className="flex-1 flex items-center justify-center">
                    <p className={`text-mystic-300 text-center leading-relaxed ${textSizeMap[size]}`}>
                      {isReversed ? card.reversed.slice(0, 60) + '...' : card.upright.slice(0, 60) + '...'}
                    </p>
                  </div>
                )}

                {/* Keywords */}
                <div className="flex flex-wrap gap-0.5 mt-2 pt-2 border-t border-gold-400/15">
                  {card.keywords.slice(0, 3).map(kw => (
                    <span key={kw} className="px-1.5 py-0.5 rounded-full bg-gold-500/8 text-gold-400/70 text-[8px]">{kw}</span>
                  ))}
                </div>

                {isReversed !== undefined && (
                  <div className={`text-center mt-1 ${isReversed ? 'text-rose-400' : 'text-green-400'}`}
                    style={{ fontSize: '8px' }}>
                    {isReversed ? '↓ 逆位' : '↑ 正位'}
                  </div>
                )}
              </div>
            ) : (
              <div className="w-full h-full rounded-2xl bg-mystic-800 flex items-center justify-center">
                <span className="text-mystic-500 text-sm">🃏</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
