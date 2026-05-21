import { useState, useMemo, useRef } from 'react'
import { Sparkles, RefreshCw, Search, Grid3X3, BookOpen, ShieldQuestion, X } from 'lucide-react'
import GlassPanel from '../../components/ui/GlassPanel'
import Button from '../../components/ui/Button'
import Modal from '../../components/ui/Modal'
import TarotCard3D from '../../components/TarotCard3D/TarotCard3D'
import { allCards, majorArcana, minorArcana, spreads, type TarotCard, type SpreadType } from '../../data/tarotData'

type DrawnCard = { card: TarotCard; isReversed: boolean }
type ViewMode = 'draw' | 'browse'

export default function Tarot() {
  // Draw state
  const [activeSpread, setActiveSpread] = useState<SpreadType>(spreads[0])
  const [question, setQuestion] = useState('')
  const [drawnCards, setDrawnCards] = useState<DrawnCard[]>([])
  const [flippingStates, setFlippingStates] = useState<boolean[]>([])
  const [isDrawing, setIsDrawing] = useState(false)
  const [showAllCards, setShowAllCards] = useState(false)
  const timeoutRef = useRef<number[]>([])

  // Browse state
  const [viewMode, setViewMode] = useState<ViewMode>('draw')
  const [browseFilter, setBrowseFilter] = useState<'all' | 'major' | 'wands' | 'cups' | 'swords' | 'pentacles'>('all')
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCard, setSelectedCard] = useState<TarotCard | null>(null)

  const drawCards = () => {
    // Clear old timeouts
    timeoutRef.current.forEach(clearTimeout)
    timeoutRef.current = []

    setIsDrawing(true)
    setDrawnCards([])
    setFlippingStates([])

    const pool = activeSpread.id === 'single'
      ? majorArcana
      : [...majorArcana, ...minorArcana.slice(0, 18)]

    const selected: DrawnCard[] = []
    const usedIndices = new Set<number>()

    for (let i = 0; i < activeSpread.cardCount; i++) {
      let idx: number
      do { idx = Math.floor(Math.random() * pool.length) } while (usedIndices.has(idx) && usedIndices.size < pool.length)
      usedIndices.add(idx)
      selected.push({ card: pool[idx], isReversed: Math.random() > 0.5 })
    }

    selected.forEach((_, i) => {
      const id = window.setTimeout(() => {
        setDrawnCards(prev => {
          const next = [...prev, selected[i]]
          setFlippingStates(prev2 => {
            const n = [...prev2]; n[i] = false; return n
          })
          if (i === selected.length - 1) setIsDrawing(false)
          return next
        })
        setFlippingStates(prev => { const n = [...prev]; n[i] = true; return n })
      }, i * 600)
      timeoutRef.current.push(id)
    })
  }

  const reset = () => {
    timeoutRef.current.forEach(clearTimeout)
    timeoutRef.current = []
    setDrawnCards([])
    setFlippingStates([])
    setQuestion('')
  }

  // Browse filtering
  const filteredCards = useMemo(() => {
    let cards: TarotCard[] = []
    if (browseFilter === 'all') cards = [...majorArcana, ...minorArcana]
    else if (browseFilter === 'major') cards = majorArcana
    else cards = minorArcana.filter(c => c.suit === browseFilter)

    if (searchTerm) {
      const term = searchTerm.toLowerCase()
      cards = cards.filter(c =>
        c.name.includes(term) || c.nameEn.toLowerCase().includes(term) ||
        c.keywords.some(k => k.includes(term))
      )
    }

    return cards
  }, [browseFilter, searchTerm])

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 space-y-8">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-4xl font-bold gradient-text mb-2" style={{ fontFamily: 'Georgia, serif' }}>塔罗圣殿</h1>
        <p className="text-mystic-400 text-sm">穿越78张牌的智慧，聆听宇宙的低语</p>
      </div>

      {/* Mode Tabs */}
      <div className="flex justify-center gap-2">
        {[
          { mode: 'draw' as const, label: '抽牌占卜', icon: Sparkles },
          { mode: 'browse' as const, label: '牌库浏览', icon: BookOpen },
        ].map(t => (
          <button
            key={t.mode}
            onClick={() => setViewMode(t.mode)}
            className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all flex items-center gap-2 ${
              viewMode === t.mode
                ? 'bg-gold-500/20 text-gold-300 border border-gold-400/30 shadow-lg shadow-gold-500/10'
                : 'text-mystic-300 hover:text-white hover:bg-mystic-500/10'
            }`}
          >
            <t.icon className="w-4 h-4" />{t.label}
          </button>
        ))}
      </div>

      {/* ==================== DRAW MODE ==================== */}
      {viewMode === 'draw' && (
        <>
          {/* Spread Selector */}
          {!isDrawing && drawnCards.length === 0 && (
            <>
              <GlassPanel className="p-6">
                <h3 className="text-white font-bold text-lg mb-2 flex items-center gap-2">
                  <Grid3X3 className="w-5 h-5 text-gold-400" />
                  选择牌阵
                </h3>
                <p className="text-mystic-400 text-sm mb-4">每种牌阵提供了不同深度的解读视角</p>
                <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
                  {spreads.map(spread => (
                    <button
                      key={spread.id}
                      onClick={() => { setActiveSpread(spread); reset() }}
                      className={`p-4 rounded-xl text-center transition-all ${
                        activeSpread.id === spread.id
                          ? 'bg-gradient-to-b from-gold-500/20 to-mystic-500/20 border-2 border-gold-400/40 shadow-lg shadow-gold-500/10'
                          : 'bg-mystic-800/40 border border-mystic-500/10 hover:border-mystic-400/30'
                      }`}
                    >
                      <div className="text-2xl mb-2">
                        {{ single: '🃏', three: '🔄', celtic: '✝️', love: '💕', horseshoe: '🧲' }[spread.id]}
                      </div>
                      <div className="text-sm font-bold text-white mb-1">{spread.name}</div>
                      <div className="text-[10px] text-mystic-400 mb-2">{spread.cardCount}张牌</div>
                      <div className="text-xs text-green-400">免费</div>
                    </button>
                  ))}
                </div>
              </GlassPanel>

              {/* Question Input */}
              <GlassPanel className="p-6">
                <h3 className="text-white font-bold mb-3 flex items-center gap-2">
                  <ShieldQuestion className="w-5 h-5 text-gold-400" />
                  你心中的问题（可选）
                </h3>
                <div className="flex gap-3">
                  <input
                    value={question}
                    onChange={e => setQuestion(e.target.value)}
                    placeholder="静心冥想，写下你想问的问题..."
                    className="flex-1 px-4 py-3 rounded-xl bg-mystic-800/60 border border-mystic-500/30 text-white placeholder:text-mystic-400 focus:outline-none focus:border-gold-400/50 transition-all text-sm"
                  />
                </div>
                <p className="text-xs text-mystic-500 mt-2 text-center">
                  静心冥想，保持内心平静。宇宙已经准备好回答你的问题。
                </p>
              </GlassPanel>
            </>
          )}

          {/* Draw Button */}
          {!isDrawing && drawnCards.length === 0 && (
            <div className="text-center">
              <Button variant="gold" size="lg" onClick={drawCards}>
                <Sparkles className="w-5 h-5 inline mr-2" />
                开始抽牌
              </Button>
              <p className="text-xs text-mystic-500 mt-3">点击抽牌，宇宙将为你揭示答案</p>
            </div>
          )}

          {/* Spread Display */}
          {drawnCards.length > 0 && (
            <div className="space-y-8">
              {/* Active reading header */}
              {question && (
                <GlassPanel className="p-4 text-center">
                  <p className="text-mystic-400 text-xs mb-1">你的问题</p>
                  <p className="text-white text-lg" style={{ fontFamily: 'Georgia, serif' }}>"{question}"</p>
                </GlassPanel>
              )}

              {/* Cards in spread layout */}
              <GlassPanel className="p-8" glow>
                <h3 className="text-white font-bold text-lg mb-6 text-center">{activeSpread.name}</h3>

                {activeSpread.layout === 'linear' && (
                  <div className="flex flex-wrap justify-center gap-6">
                    {drawnCards.map((dc, i) => (
                      <TarotCard3D
                        key={i}
                        card={dc.card}
                        isReversed={dc.isReversed}
                        isFlipped={true}
                        isFlipping={flippingStates[i]}
                        position={activeSpread.positions[i]?.label}
                        positionDesc={activeSpread.positions[i]?.description}
                        size={activeSpread.cardCount <= 3 ? 'lg' : 'md'}
                        showDetail={activeSpread.cardCount <= 3}
                        onClick={() => setSelectedCard(dc.card)}
                      />
                    ))}
                  </div>
                )}

                {activeSpread.layout === 'cross' && (
                  <div className="relative flex flex-col items-center gap-4">
                    {/* Cross center: cards 1-6 */}
                    <div className="flex justify-center gap-4">
                      <TarotCard3D card={drawnCards[3]?.card} isReversed={drawnCards[3]?.isReversed} isFlipped position={activeSpread.positions[3]?.label} size="sm" onClick={() => setSelectedCard(drawnCards[3]?.card)} />
                      <div className="flex flex-col items-center gap-2">
                        <TarotCard3D card={drawnCards[5]?.card} isReversed={drawnCards[5]?.isReversed} isFlipped position={activeSpread.positions[5]?.label} size="sm" onClick={() => setSelectedCard(drawnCards[5]?.card)} />
                        <div className="flex gap-2">
                          <TarotCard3D card={drawnCards[1]?.card} isReversed={drawnCards[1]?.isReversed} isFlipped position={activeSpread.positions[1]?.label} size="sm" onClick={() => setSelectedCard(drawnCards[1]?.card)} />
                          <TarotCard3D card={drawnCards[0]?.card} isReversed={drawnCards[0]?.isReversed} isFlipped position={activeSpread.positions[0]?.label} size="sm" onClick={() => setSelectedCard(drawnCards[0]?.card)} />
                          <TarotCard3D card={drawnCards[2]?.card} isReversed={drawnCards[2]?.isReversed} isFlipped position={activeSpread.positions[2]?.label} size="sm" onClick={() => setSelectedCard(drawnCards[2]?.card)} />
                        </div>
                        <TarotCard3D card={drawnCards[4]?.card} isReversed={drawnCards[4]?.isReversed} isFlipped position={activeSpread.positions[4]?.label} size="sm" onClick={() => setSelectedCard(drawnCards[4]?.card)} />
                      </div>
                    </div>
                    {/* Staff: cards 7-10 */}
                    <div className="flex gap-4">
                      {drawnCards.slice(6, 10).map((dc, i) => (
                        <TarotCard3D key={i+6} card={dc.card} isReversed={dc.isReversed} isFlipped position={activeSpread.positions[i+6]?.label} size="sm" onClick={() => setSelectedCard(dc.card)} />
                      ))}
                    </div>
                  </div>
                )}

                {activeSpread.layout === 'horseshoe' && (
                  <div className="flex flex-wrap justify-center gap-4"
                    style={{ maxWidth: activeSpread.cardCount <= 5 ? '500px' : '700px', margin: '0 auto' }}>
                    {drawnCards.map((dc, i) => (
                      <TarotCard3D
                        key={i}
                        card={dc.card}
                        isReversed={dc.isReversed}
                        isFlipped
                        position={activeSpread.positions[i]?.label}
                        size="sm"
                        onClick={() => setSelectedCard(dc.card)}
                      />
                    ))}
                  </div>
                )}

                {/* Reset */}
                <div className="text-center mt-8">
                  <div className="flex justify-center gap-3">
                    <Button variant="gold" onClick={drawCards} disabled={isDrawing}>
                      <RefreshCw className={`w-4 h-4 inline mr-1 ${isDrawing ? 'animate-spin' : ''}`} />
                      重新抽牌
                    </Button>
                    <Button variant="ghost" onClick={reset}>返回选择牌阵</Button>
                  </div>
                </div>
              </GlassPanel>

              {/* Card detail list */}
              <div className="space-y-4">
                <h3 className="text-white font-bold text-lg">逐牌详解</h3>
                {drawnCards.map((dc, i) => {
                  const pos = activeSpread.positions[i]
                  return (
                    <GlassPanel key={i} className="p-5 flex gap-4">
                      <div className="shrink-0 w-16 text-center">
                        <div className="text-3xl mb-1">
                          {dc.card.suit ? { wands: '🪄', cups: '🏆', swords: '⚔️', pentacles: '🪙' }[dc.card.suit] : '🔮'}
                        </div>
                        <span className={`text-[10px] px-1.5 py-0.5 rounded-full ${dc.isReversed ? 'bg-rose-500/20 text-rose-300' : 'bg-green-500/20 text-green-300'}`}>
                          {dc.isReversed ? '逆位' : '正位'}
                        </span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          {pos && <span className="text-xs text-gold-400 bg-gold-500/10 px-2 py-0.5 rounded-full">{pos.label}</span>}
                          <h4 className="text-white font-bold text-sm">{dc.card.name}</h4>
                          <span className="text-mystic-500 text-xs">{dc.card.nameEn}</span>
                        </div>
                        <p className="text-mystic-200 text-sm leading-relaxed mb-2">
                          {dc.isReversed ? dc.card.reversed : dc.card.upright}
                        </p>
                        <div className="grid grid-cols-3 gap-2 text-xs">
                          <button onClick={() => setSelectedCard(dc.card)} className="text-cosmic-400 hover:underline text-left">
                            💕 {dc.card.love.slice(0, 25)}...
                          </button>
                          <button onClick={() => setSelectedCard(dc.card)} className="text-gold-400 hover:underline text-left">
                            💼 {dc.card.career.slice(0, 25)}...
                          </button>
                          <button onClick={() => setSelectedCard(dc.card)} className="text-green-400 hover:underline text-left">
                            💡 {dc.card.advice.slice(0, 25)}...
                          </button>
                        </div>
                      </div>
                    </GlassPanel>
                  )
                })}
              </div>
            </div>
          )}
        </>
      )}

      {/* ==================== BROWSE MODE ==================== */}
      {viewMode === 'browse' && (
        <>
          {/* Filter Bar */}
          <GlassPanel className="p-4">
            <div className="flex flex-col md:flex-row gap-4 items-center">
              <div className="flex gap-2 flex-wrap justify-center">
                {[
                  { key: 'all' as const, label: '全部 78张' },
                  { key: 'major' as const, label: '大阿尔卡纳' },
                  { key: 'wands' as const, label: '🪄 权杖' },
                  { key: 'cups' as const, label: '🏆 圣杯' },
                  { key: 'swords' as const, label: '⚔️ 宝剑' },
                  { key: 'pentacles' as const, label: '🪙 星币' },
                ].map(f => (
                  <button
                    key={f.key}
                    onClick={() => setBrowseFilter(f.key)}
                    className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
                      browseFilter === f.key
                        ? 'bg-gold-500/20 text-gold-300 border border-gold-400/30'
                        : 'text-mystic-300 hover:text-white hover:bg-mystic-500/10'
                    }`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-mystic-400" />
                <input
                  value={searchTerm}
                  onChange={e => setSearchTerm(e.target.value)}
                  placeholder="搜索牌名、关键词..."
                  className="w-full pl-10 pr-4 py-2 rounded-xl bg-mystic-800/60 border border-mystic-500/30 text-white placeholder:text-mystic-400 focus:outline-none focus:border-gold-400/50 text-sm"
                />
                {searchTerm && (
                  <button onClick={() => setSearchTerm('')} className="absolute right-3 top-1/2 -translate-y-1/2">
                    <X className="w-4 h-4 text-mystic-400" />
                  </button>
                )}
              </div>
            </div>
          </GlassPanel>

          {/* Card Grid */}
          <div className="grid grid-cols-3 md:grid-cols-5 lg:grid-cols-7 gap-3">
            {filteredCards.map(card => (
              <button
                key={card.id}
                onClick={() => setSelectedCard(card)}
                className="p-3 rounded-xl bg-mystic-800/40 border border-mystic-500/10 hover:border-gold-400/30 hover:bg-mystic-800/60 transition-all text-center group"
              >
                <div className="text-2xl mb-1.5">
                  {card.suit ? { wands: '🪄', cups: '🏆', swords: '⚔️', pentacles: '🪙' }[card.suit] : '🔮'}
                </div>
                <div className="text-xs font-bold text-white group-hover:text-gold-300 transition-colors">{card.name}</div>
                <div className="text-[9px] text-mystic-500">{card.nameEn}</div>
                <div className="text-[9px] text-mystic-400 mt-1">{card.element}{card.planet ? ` · ${card.planet}` : ''}</div>
              </button>
            ))}
          </div>

          {filteredCards.length === 0 && (
            <div className="text-center py-12 text-mystic-400">
              <Search className="w-12 h-12 mx-auto mb-4 opacity-30" />
              <p>没有找到匹配的牌卡</p>
            </div>
          )}
        </>
      )}

      {/* Card Detail Modal */}
      <Modal isOpen={!!selectedCard} onClose={() => setSelectedCard(null)} title={selectedCard?.name || ''}>
        {selectedCard && (
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-sm text-mystic-400">
              <span>{selectedCard.nameEn}</span>
              <span>·</span>
              <span>{selectedCard.arcana === 'major' ? '大阿尔卡纳' : '小阿尔卡纳'}</span>
              {selectedCard.suit && (
                <>
                  <span>·</span>
                  <span>{{ wands: '权杖', cups: '圣杯', swords: '宝剑', pentacles: '星币' }[selectedCard.suit]}</span>
                </>
              )}
            </div>

            <div className="flex flex-wrap gap-1.5">
              <span className="px-2.5 py-1 rounded-full text-xs bg-mystic-500/20 text-mystic-200">{selectedCard.element}</span>
              {selectedCard.planet && <span className="px-2.5 py-1 rounded-full text-xs bg-mystic-500/20 text-mystic-200">{selectedCard.planet}</span>}
              {selectedCard.zodiac && <span className="px-2.5 py-1 rounded-full text-xs bg-mystic-500/20 text-mystic-200">{selectedCard.zodiac}</span>}
            </div>

            <div className="flex flex-wrap gap-1">
              {selectedCard.keywords.map(kw => (
                <span key={kw} className="px-2.5 py-1 rounded-full text-xs bg-gold-500/10 text-gold-400 border border-gold-400/15">{kw}</span>
              ))}
            </div>

            <div>
              <h4 className="text-green-400 font-medium text-sm mb-1">正位含义 ↑</h4>
              <p className="text-mystic-200 text-sm leading-relaxed">{selectedCard.upright}</p>
            </div>

            <div>
              <h4 className="text-rose-400 font-medium text-sm mb-1">逆位含义 ↓</h4>
              <p className="text-mystic-200 text-sm leading-relaxed">{selectedCard.reversed}</p>
            </div>

            <div className="grid grid-cols-1 gap-3 pt-2 border-t border-mystic-500/20">
              <div>
                <div className="text-rose-400 font-medium text-xs mb-1">💕 爱情运势</div>
                <p className="text-mystic-300 text-sm">{selectedCard.love}</p>
              </div>
              <div>
                <div className="text-cosmic-400 font-medium text-xs mb-1">💼 事业学业</div>
                <p className="text-mystic-300 text-sm">{selectedCard.career}</p>
              </div>
              <div>
                <div className="text-purple-400 font-medium text-xs mb-1">🌟 灵性成长</div>
                <p className="text-mystic-300 text-sm">{selectedCard.spiritual}</p>
              </div>
              <div>
                <div className="text-gold-400 font-medium text-xs mb-1">💡 宇宙建议</div>
                <p className="text-mystic-300 text-sm">{selectedCard.advice}</p>
              </div>
            </div>
          </div>
        )}
      </Modal>

    </div>
  )
}
