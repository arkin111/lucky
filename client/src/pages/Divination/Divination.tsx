import { useState } from 'react'
import { Shuffle, Scroll } from 'lucide-react'
import GlassPanel from '../../components/ui/GlassPanel'
import Button from '../../components/ui/Button'
import { drawLots, xiaoLiuRen } from '../../utils/fortune'

export default function Divination() {
  const [lotResult, setLotResult] = useState<ReturnType<typeof drawLots> | null>(null)
  const [xlrResult, setXlrResult] = useState<ReturnType<typeof xiaoLiuRen> | null>(null)
  const [tab, setTab] = useState<'lots' | 'xlr'>('lots')

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 space-y-8">
      <div className="text-center">
        <h1 className="text-3xl font-bold gradient-text mb-2" style={{ fontFamily: 'Georgia, serif' }}>灵签占卜</h1>
        <p className="text-mystic-400 text-sm">诚心求签，明心见性</p>
      </div>

      <div className="flex justify-center gap-2">
        {[
          { key: 'lots' as const, label: '观音灵签' },
          { key: 'xlr' as const, label: '小六壬' },
        ].map(t => (
          <button
            key={t.key}
            onClick={() => setTab(t.key)}
            className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${
              tab === t.key ? 'bg-gold-500/20 text-gold-300 border border-gold-400/30' : 'text-mystic-300'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {tab === 'lots' ? (
        <div className="space-y-6">
          <div className="text-center">
            <Button variant="gold" size="lg" onClick={() => setLotResult(drawLots())}>
              <Shuffle className="w-5 h-5 inline mr-2" />
              摇签求签
            </Button>
          </div>

          {lotResult && (
            <GlassPanel className="p-8 text-center" glow>
              <div className={`text-6xl font-bold mb-2 ${
                lotResult.level.includes('上') ? 'text-green-400' :
                lotResult.level.includes('下') ? 'text-rose-400' : 'text-gold-400'
              }`}>
                第{lotResult.number}签
              </div>
              <div className="text-2xl font-bold text-white mb-4" style={{ fontFamily: 'Georgia, serif' }}>
                {lotResult.level}
              </div>
              <div className="p-4 rounded-lg bg-mystic-800/40 mb-4">
                <p className="text-mystic-200 leading-relaxed italic text-sm">{lotResult.poem}</p>
              </div>
              <p className="text-mystic-200 text-sm leading-relaxed">{lotResult.explanation}</p>
              <Button variant="ghost" size="sm" className="mt-4" onClick={() => setLotResult(drawLots())}>
                再求一签
              </Button>
            </GlassPanel>
          )}
        </div>
      ) : (
        <div className="space-y-6">
          <div className="text-center">
            <Button variant="gold" size="lg" onClick={() => setXlrResult(xiaoLiuRen())}>
              <Scroll className="w-5 h-5 inline mr-2" />
              掐指一算
            </Button>
          </div>

          {xlrResult && (
            <GlassPanel className="p-8 text-center" glow>
              <div className="text-sm text-mystic-400 mb-2">{xlrResult.method}</div>
              <div className={`text-4xl font-bold mb-4 ${
                ['大安','速喜','小吉'].includes(xlrResult.result) ? 'text-green-400' :
                xlrResult.result === '空亡' ? 'text-rose-400' : 'text-gold-400'
              }`} style={{ fontFamily: 'Georgia, serif' }}>
                {xlrResult.result}
              </div>
              <p className="text-mystic-200 text-sm leading-relaxed">{xlrResult.interpretation}</p>
              <Button variant="ghost" size="sm" className="mt-4" onClick={() => setXlrResult(xiaoLiuRen())}>
                再算一次
              </Button>
            </GlassPanel>
          )}

          {/* Six palaces reference */}
          <div className="grid grid-cols-3 md:grid-cols-6 gap-2">
            {['大安','留连','速喜','赤口','小吉','空亡'].map(p => (
              <GlassPanel key={p} className="p-3 text-center text-xs">
                <div className="text-mystic-200">{p}</div>
              </GlassPanel>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
