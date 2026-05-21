import { useState, useMemo } from 'react'
import { Calendar, ChevronLeft, ChevronRight } from 'lucide-react'
import GlassPanel from '../../components/ui/GlassPanel'
import { getAuspiciousDay } from '../../utils/fortune'

export default function LuckyDay() {
  const today = new Date()
  const [year, setYear] = useState(today.getFullYear())
  const [month, setMonth] = useState(today.getMonth() + 1)
  const [selectedDate, setSelectedDate] = useState<string | null>(null)

  const { days } = useMemo(() => getAuspiciousDay(year, month), [year, month])
  const daysInMonth = new Date(year, month, 0).getDate()
  const firstDayOfWeek = new Date(year, month - 1, 1).getDay()

  const prevMonth = () => {
    if (month === 1) { setMonth(12); setYear(y => y - 1) }
    else setMonth(m => m - 1)
    setSelectedDate(null)
  }

  const nextMonth = () => {
    if (month === 12) { setMonth(1); setYear(y => y + 1) }
    else setMonth(m => m + 1)
    setSelectedDate(null)
  }

  const selectedInfo = days.find(d => d.date === selectedDate)

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 space-y-8">
      <div className="text-center">
        <h1 className="text-3xl font-bold gradient-text mb-2" style={{ fontFamily: 'Georgia, serif' }}>黄道吉日</h1>
        <p className="text-mystic-400 text-sm">择良辰吉日，顺天时而为</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Calendar */}
        <div className="md:col-span-2">
          <GlassPanel className="p-6">
            <div className="flex items-center justify-between mb-6">
              <button onClick={prevMonth} className="p-2 text-mystic-300 hover:text-white"><ChevronLeft className="w-5 h-5" /></button>
              <h3 className="text-lg font-bold text-white">{year}年{month}月</h3>
              <button onClick={nextMonth} className="p-2 text-mystic-300 hover:text-white"><ChevronRight className="w-5 h-5" /></button>
            </div>

            <div className="grid grid-cols-7 gap-1 mb-2">
              {['日','一','二','三','四','五','六'].map(d => (
                <div key={d} className="text-center text-xs text-mystic-400 py-1">{d}</div>
              ))}
            </div>

            <div className="grid grid-cols-7 gap-1">
              {Array.from({ length: firstDayOfWeek }).map((_, i) => (
                <div key={`empty-${i}`} />
              ))}
              {Array.from({ length: daysInMonth }).map((_, i) => {
                const d = i + 1
                const dateStr = `${year}-${String(month).padStart(2, '0')}-${String(d).padStart(2, '0')}`
                const dayInfo = days.find(di => di.date === dateStr)
                const score = dayInfo?.score || 50
                const bgColor = score >= 80 ? 'bg-green-500/15 text-green-300' : score >= 60 ? 'bg-gold-500/10 text-gold-300' : 'bg-mystic-800/40 text-mystic-300'
                const isSelected = selectedDate === dateStr

                return (
                  <button
                    key={d}
                    onClick={() => setSelectedDate(dateStr)}
                    className={`aspect-square rounded-lg text-sm flex flex-col items-center justify-center transition-all ${bgColor} ${isSelected ? 'ring-2 ring-gold-400' : ''} hover:ring-1 hover:ring-gold-400/50`}
                  >
                    <span>{d}</span>
                    <span className="text-[10px] opacity-70">{score >= 80 ? '吉' : score >= 60 ? '平' : '凶'}</span>
                  </button>
                )
              })}
            </div>

            <div className="flex gap-4 mt-4 text-xs justify-center">
              <span className="flex items-center gap-1"><span className="w-3 h-3 rounded bg-green-500/15" /> 大吉</span>
              <span className="flex items-center gap-1"><span className="w-3 h-3 rounded bg-gold-500/10" /> 中平</span>
              <span className="flex items-center gap-1"><span className="w-3 h-3 rounded bg-mystic-800/40" /> 慎行</span>
            </div>
          </GlassPanel>
        </div>

        {/* Detail */}
        <div>
          {selectedInfo ? (
            <GlassPanel className="p-5 h-full" glow>
              <div className="text-center mb-4">
                <Calendar className="w-8 h-8 text-gold-400 mx-auto mb-2" />
                <h3 className="text-white font-bold">{selectedInfo.date}</h3>
                <div className="text-2xl font-bold text-green-400 mt-1">{selectedInfo.score}分 · 宜事之日</div>
              </div>

              <div className="space-y-3">
                <div>
                  <h4 className="text-sm text-green-300 mb-2">✅ 宜</h4>
                  <div className="flex flex-wrap gap-1">
                    {selectedInfo.suitable.map(s => (
                      <span key={s} className="px-2 py-1 text-xs rounded-full bg-green-500/10 text-green-300">{s}</span>
                    ))}
                  </div>
                </div>
                <div>
                  <h4 className="text-sm text-rose-300 mb-2">❌ 忌</h4>
                  <div className="flex flex-wrap gap-1">
                    {selectedInfo.unsuitable.map(s => (
                      <span key={s} className="px-2 py-1 text-xs rounded-full bg-rose-500/10 text-rose-300">{s}</span>
                    ))}
                  </div>
                </div>
              </div>
            </GlassPanel>
          ) : (
            <GlassPanel className="p-5 h-full flex items-center justify-center">
              <p className="text-mystic-400 text-sm text-center">选择一个日期<br />查看详细宜忌</p>
            </GlassPanel>
          )}
        </div>
      </div>
    </div>
  )
}
