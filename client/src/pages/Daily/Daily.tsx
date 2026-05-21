import { useState, useEffect, useMemo } from 'react'
import { Sparkles, Heart, Briefcase, Coins, Activity, Users, Shield, Zap, MapPin, Hash, Palette } from 'lucide-react'
import GlassPanel from '../../components/ui/GlassPanel'
import { zodiacSigns, chineseZodiac, zodiacDetails, zodiacYears, lifeAspects } from '../../data/constants'
import { getZodiacFortune, getRichZodiacFortune } from '../../utils/fortune'

type ZodiacFortune = ReturnType<typeof getRichZodiacFortune>

export default function Daily() {
  const today = new Date()
  const currentMonth = today.getMonth() + 1
  const currentDay = today.getDate()

  const currentSign = zodiacSigns.find(s => {
    const [m1, d1] = s.date.split('-')[0].split('.').map(Number)
    const [m2, d2] = s.date.split('-')[1].split('.').map(Number)
    if (m1 <= m2) return (currentMonth === m1 && currentDay >= d1) || (currentMonth === m2 && currentDay <= d2)
    return (currentMonth === m1 && currentDay >= d1) || (currentMonth === m2 && currentDay <= d2)
  }) || zodiacSigns[0]

  const [selectedSign, setSelectedSign] = useState(currentSign)
  const [fortune, setFortune] = useState(getZodiacFortune(zodiacSigns.indexOf(selectedSign)))
  const [tab, setTab] = useState<'zodiac' | 'chinese'>('zodiac')

  // Chinese zodiac state
  const userZodiacIndex = today.getFullYear() % 12
  const [selectedZodiac, setSelectedZodiac] = useState(chineseZodiac[userZodiacIndex])
  const [cnFortune, setCnFortune] = useState<ZodiacFortune>(getRichZodiacFortune(chineseZodiac[userZodiacIndex]))
  useEffect(() => {
    setFortune(getZodiacFortune(zodiacSigns.indexOf(selectedSign)))
  }, [selectedSign])

  useEffect(() => {
    setCnFortune(getRichZodiacFortune(selectedZodiac))
  }, [selectedZodiac])

  const detail = zodiacDetails[selectedZodiac]
  const cnScores = useMemo(() => [
    { label: '综合运势', value: cnFortune.overall, icon: Zap, color: '#d4a745' },
    { label: '爱情运势', value: cnFortune.love, icon: Heart, color: '#e8567a' },
    { label: '事业学业', value: cnFortune.career, icon: Briefcase, color: '#6ab0f0' },
    { label: '财富运势', value: cnFortune.wealth, icon: Coins, color: '#ffb347' },
    { label: '健康运势', value: cnFortune.health, icon: Activity, color: '#4ecdc4' },
    { label: '人际关系', value: cnFortune.social, icon: Users, color: '#b8a0d8' },
  ], [cnFortune])

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 space-y-8">
      <div className="text-center">
        <h1 className="text-3xl font-bold gradient-text mb-2" style={{ fontFamily: 'Georgia, serif' }}>每日运势</h1>
        <p className="text-mystic-400 text-sm">{today.getFullYear()}年{today.getMonth() + 1}月{today.getDate()}日</p>
      </div>

      {/* Tabs */}
      <div className="flex justify-center gap-2">
        {[
          { key: 'zodiac' as const, label: '星座运势', icon: '✨' },
          { key: 'chinese' as const, label: '生肖运势', icon: '🐲' },
        ].map(t => (
          <button
            key={t.key}
            onClick={() => setTab(t.key)}
            className={`px-6 py-2.5 rounded-full text-sm font-medium transition-all ${
              tab === t.key
                ? 'bg-gold-500/20 text-gold-300 border border-gold-400/30 shadow-lg shadow-gold-500/10'
                : 'text-mystic-300 hover:text-white hover:bg-mystic-500/10'
            }`}
          >
            <span className="mr-1.5">{t.icon}</span>{t.label}
          </button>
        ))}
      </div>

      {/* ==================== ZODIAC TAB ==================== */}
      {tab === 'zodiac' ? (
        <>
          {/* Zodiac Selector */}
          <div className="flex flex-wrap justify-center gap-2">
            {zodiacSigns.map(sign => (
              <button
                key={sign.name}
                onClick={() => setSelectedSign(sign)}
                className={`px-4 py-2 rounded-lg text-sm transition-all ${
                  selectedSign.name === sign.name
                    ? 'bg-mystic-500/30 border border-gold-400/40 text-white shadow-lg shadow-gold-500/10'
                    : 'text-mystic-300 hover:bg-mystic-500/15'
                }`}
              >
                <span className="mr-1">{sign.emoji}</span>{sign.name}
              </button>
            ))}
          </div>

          {/* Zodiac Fortune Display */}
          <GlassPanel className="p-8" glow>
            <div className="text-center mb-6">
              <span className="text-5xl">{selectedSign.emoji}</span>
              <h2 className="text-2xl font-bold text-white mt-2">{selectedSign.name}</h2>
              <p className="text-mystic-400 text-sm">{selectedSign.date} · {selectedSign.element}象星座</p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-8">
              {lifeAspects.slice(0, 5).map((aspect, i) => {
                const values = [fortune.overall, fortune.love, fortune.career, fortune.wealth, fortune.health]
                const value = values[i]
                const color = value >= 80 ? 'text-green-400' : value >= 60 ? 'text-gold-400' : 'text-rose-400'
                return (
                  <div key={aspect} className="text-center p-3 rounded-lg bg-mystic-800/40">
                    <div className={`text-2xl font-bold ${color}`}>{value}%</div>
                    <div className="text-xs text-mystic-300 mt-1">{aspect}</div>
                  </div>
                )
              })}
            </div>

            <div className="space-y-4 text-left">
              <div className="flex flex-wrap gap-3 text-sm">
                <span className="px-3 py-1 rounded-full bg-mystic-500/20 text-mystic-200">
                  幸运色：<span className="text-gold-300">{fortune.luckyColor}</span>
                </span>
                <span className="px-3 py-1 rounded-full bg-mystic-500/20 text-mystic-200">
                  幸运数字：<span className="text-gold-300">{fortune.luckyNumber}</span>
                </span>
              </div>
              <p className="text-mystic-200 leading-relaxed text-sm">{fortune.description}</p>
            </div>
          </GlassPanel>
        </>
      ) : (
        /* ==================== CHINESE ZODIAC TAB ==================== */
        <>
          {/* Selected Zodiac Header */}
          <GlassPanel className="p-6" glow>
            <div className="flex flex-col md:flex-row items-center gap-6">
              <div className="text-center shrink-0">
                <div className="text-7xl mb-2">{detail.emoji}</div>
                <div className="px-3 py-1 rounded-full bg-mystic-500/20 text-sm text-mystic-200 inline-block">
                  {detail.element} · {detail.yinYang}性
                </div>
              </div>
              <div className="flex-1 text-center md:text-left">
                <h2 className="text-3xl font-bold text-white mb-2">{selectedZodiac}年生肖运势</h2>
                <p className="text-mystic-400 text-sm mb-2">
                  出生年份：{zodiacYears.find(z => z.name === selectedZodiac)?.years.slice(0, 3).join('、')} 等
                </p>
                <p className="text-mystic-300 text-sm leading-relaxed">{detail.monthlyFortune}</p>
              </div>
            </div>
          </GlassPanel>

          {/* Zodiac Grid */}
          <GlassPanel className="p-6">
            <h3 className="text-white font-bold mb-4 text-center">十二生肖 · 点击查看运势</h3>
            <div className="grid grid-cols-4 md:grid-cols-6 gap-3">
              {chineseZodiac.map(z => {
                const d = zodiacDetails[z]
                const isSelected = selectedZodiac === z
                return (
                  <button
                    key={z}
                    onClick={() => setSelectedZodiac(z)}
                    className={`p-4 rounded-xl text-center transition-all duration-300 ${
                      isSelected
                        ? 'bg-gradient-to-b from-gold-500/20 to-rose-500/10 border-2 border-gold-400/50 scale-105 shadow-lg shadow-gold-500/15'
                        : 'bg-mystic-800/40 border border-mystic-500/10 hover:border-mystic-400/30 hover:bg-mystic-800/60'
                    }`}
                  >
                    <div className="text-3xl mb-2">{d.emoji}</div>
                    <div className={`text-sm font-bold ${isSelected ? 'text-gold-300' : 'text-white'}`}>{z}</div>
                    <div className="text-[10px] text-mystic-400 mt-0.5">{d.element} · {d.yinYang}</div>
                  </button>
                )
              })}
            </div>
          </GlassPanel>

          {/* Score Rings */}
          <GlassPanel className="p-6">
            <h3 className="text-white font-bold text-lg mb-6 text-center">六大维度运势</h3>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {cnScores.map(s => (
                <div key={s.label} className="text-center p-4 rounded-xl bg-mystic-800/40 hover:bg-mystic-800/60 transition-colors">
                  <s.icon className="w-5 h-5 mx-auto mb-2" style={{ color: s.color }} />
                  <div className="text-xs text-mystic-400 mb-2">{s.label}</div>
                  <div className="relative w-16 h-16 mx-auto mb-2">
                    <svg className="w-16 h-16 -rotate-90" viewBox="0 0 64 64">
                      <circle cx="32" cy="32" r="26" fill="none" stroke="rgba(42,42,90,0.4)" strokeWidth="5" />
                      <circle cx="32" cy="32" r="26" fill="none" stroke={s.color} strokeWidth="5"
                        strokeDasharray={`${s.value * 1.63} 163`} strokeLinecap="round" />
                    </svg>
                    <span className="absolute inset-0 flex items-center justify-center text-base font-bold text-white">{s.value}</span>
                  </div>
                  {/* Progress bar */}
                  <div className="w-full h-1.5 rounded-full bg-mystic-700/60 mt-1 overflow-hidden">
                    <div className="h-full rounded-full transition-all duration-500" style={{ width: `${s.value}%`, backgroundColor: s.color }} />
                  </div>
                </div>
              ))}
            </div>
          </GlassPanel>

          {/* Detailed Descriptions */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              { icon: Zap, label: '综合概述', text: cnFortune.overallDescription },
              { icon: Heart, label: '爱情运势', text: cnFortune.loveDescription },
              { icon: Briefcase, label: '事业学业', text: cnFortune.careerDescription },
              { icon: Coins, label: '财富运势', text: cnFortune.wealthDescription },
              { icon: Activity, label: '健康运势', text: cnFortune.healthDescription },
            ].map(item => (
              <GlassPanel key={item.label} className="p-4 flex gap-3">
                <item.icon className="w-5 h-5 text-gold-400 mt-0.5 shrink-0" />
                <div>
                  <h4 className="text-white text-sm font-medium mb-1">{item.label}</h4>
                  <p className="text-mystic-300 text-xs leading-relaxed">{item.text}</p>
                </div>
              </GlassPanel>
            ))}
          </div>

          {/* Character Traits + Compatibility */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Personality Traits */}
            <GlassPanel className="p-6">
              <h3 className="text-white font-bold mb-4 flex items-center gap-2">
                <Shield className="w-5 h-5 text-gold-400" />
                性格特质
              </h3>
              <div className="flex flex-wrap gap-2">
                {detail.traits.map(trait => (
                  <span key={trait} className="px-4 py-2 rounded-full text-sm bg-gradient-to-r from-mystic-500/20 to-mystic-600/20 border border-mystic-400/10 text-mystic-200">
                    {trait}
                  </span>
                ))}
              </div>
            </GlassPanel>

            {/* Lucky Items */}
            <GlassPanel className="p-6">
              <h3 className="text-white font-bold mb-4 flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-gold-400" />
                幸运指南
              </h3>
              <div className="space-y-3 text-sm">
                <div className="flex items-center gap-2">
                  <Palette className="w-4 h-4 text-mystic-400" />
                  <span className="text-mystic-400">幸运色：</span>
                  <span className="text-gold-300">{detail.luckyColors.join('、')}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Hash className="w-4 h-4 text-mystic-400" />
                  <span className="text-mystic-400">幸运数字：</span>
                  <span className="text-gold-300">{detail.luckyNumbers.join('、')}</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-mystic-400" />
                  <span className="text-mystic-400">吉利方位：</span>
                  <span className="text-gold-300">{detail.luckyDirections.join('、')}</span>
                </div>
              </div>
            </GlassPanel>
          </div>

          {/* Compatibility */}
          <GlassPanel className="p-6">
            <h3 className="text-white font-bold mb-4 text-center">生肖配对</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <div className="text-sm text-green-400 font-medium mb-3 flex items-center gap-2">
                  <Heart className="w-4 h-4 fill-green-400" /> 三合贵人
                </div>
                <div className="flex gap-3">
                  {detail.compatible.map(z => {
                    const d = zodiacDetails[z]
                    return (
                      <button key={z} onClick={() => setSelectedZodiac(z)}
                        className="flex items-center gap-2 px-4 py-2 rounded-xl bg-green-500/10 border border-green-500/20 text-mystic-200 hover:bg-green-500/20 transition-colors text-sm">
                        <span className="text-lg">{d.emoji}</span>{z}
                      </button>
                    )
                  })}
                </div>
              </div>
              <div>
                <div className="text-sm text-rose-400 font-medium mb-3 flex items-center gap-2">
                  <Activity className="w-4 h-4" /> 需磨合的生肖
                </div>
                <div className="flex gap-3">
                  {detail.incompatible.map(z => {
                    const d = zodiacDetails[z]
                    return (
                      <button key={z} onClick={() => setSelectedZodiac(z)}
                        className="flex items-center gap-2 px-4 py-2 rounded-xl bg-rose-500/10 border border-rose-500/20 text-mystic-200 hover:bg-rose-500/20 transition-colors text-sm">
                        <span className="text-lg">{d.emoji}</span>{z}
                      </button>
                    )
                  })}
                </div>
              </div>
            </div>
          </GlassPanel>

        </>
      )}
    </div>
  )
}
