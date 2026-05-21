import { useState } from 'react'
import { Calculator, Compass, Sparkles, TrendingUp, Heart, Briefcase, Coins, Activity, MapPin, Palette, Hash, Star, Zap, Shield } from 'lucide-react'
import GlassPanel from '../../components/ui/GlassPanel'
import Button from '../../components/ui/Button'
import Input from '../../components/ui/Input'
import Select from '../../components/ui/Select'
import { calculateBaziEnhanced } from '../../utils/fortune'
import PageTitle from '../../components/ui/PageTitle'
import InfoCard from '../../components/ui/InfoCard'
import { elementColorMap, tenGodDescriptions, stemElement, branchElement, heavenlyStems, earthlyBranches } from '../../data/baziData'

const generateCycle: Record<string, string> = { '木':'水','火':'木','土':'火','金':'土','水':'金' }
const elementEmoji: Record<string, string> = { '木':'🌳','火':'🔥','土':'⛰️','金':'⚜️','水':'💧' }

type BaziResult = ReturnType<typeof calculateBaziEnhanced>

export default function Bazi() {
  const [year, setYear] = useState('1995')
  const [month, setMonth] = useState('6')
  const [day, setDay] = useState('15')
  const [hour, setHour] = useState('12')
  const [gender, setGender] = useState('male')
  const [name, setName] = useState('')
  const [result, setResult] = useState<BaziResult | null>(null)
  const handleCalculate = () => {
    const r = calculateBaziEnhanced(Number(year), Number(month), Number(day), Number(hour), gender as 'male' | 'female')
    setResult(r)
    window.scrollTo({ top: 500, behavior: 'smooth' })
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 space-y-8">
      {/* Header */}
      <PageTitle title="八字命理" subtitle="四柱八字 · 十神格局 · 五行能量 · 大运流年" />

      {/* Input Form */}
      <GlassPanel className="p-8" glow>
        <h3 className="text-white font-bold text-lg mb-2 flex items-center gap-2">
          <Compass className="w-5 h-5 text-gold-400" />
          输入出生信息
        </h3>
        <p className="text-mystic-400 text-sm mb-6">精确的出生时间将产生更准确的分析结果</p>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-4">
          <Input label="姓名/昵称（可选）" value={name} onChange={setName} placeholder="你的名字" />
          <Input label="出生年份" type="number" value={year} onChange={setYear} placeholder="1995" />
          <Input label="出生月份" type="number" value={month} onChange={setMonth} placeholder="6" />
          <Input label="出生日期" type="number" value={day} onChange={setDay} placeholder="15" />
          <Input label="出生时辰（时）" type="number" value={hour} onChange={setHour} placeholder="12" />
        </div>

        <Select
          label="性别"
          value={gender}
          onChange={setGender}
          options={[{ value: 'male', label: '男' }, { value: 'female', label: '女' }]}
        />

        <Button variant="gold" className="mt-6 w-full" size="lg" onClick={handleCalculate}>
          <Calculator className="w-5 h-5 inline mr-2" />
          开始排盘（免费预览）
        </Button>
      </GlassPanel>

      {result && (
        <>
          {/* ============ FOUR PILLARS ============ */}
          <GlassPanel className="p-6" glow>
            <h3 className="text-white font-bold text-lg mb-6 text-center flex items-center justify-center gap-2">
              <Star className="w-5 h-5 text-gold-400" />
              八字四柱 · 全盘解析
            </h3>

            <div className="grid grid-cols-4 gap-3">
              {result.pillars.map((p, i) => {
                const elColor = elementColorMap[p.ganElement] || '#d4a745'
                return (
                  <div key={p.name} className="text-center rounded-xl overflow-hidden border border-mystic-500/20 bg-mystic-800/40 hover:border-gold-400/30 transition-all duration-300">
                    {/* Gan row */}
                    <div className="p-3 border-b border-mystic-500/10" style={{ background: `linear-gradient(135deg, ${elColor}15, ${elColor}05)` }}>
                      <div className="text-[10px] text-mystic-400 mb-1">{p.name} · 天干</div>
                      <div className="text-3xl font-bold" style={{ color: elColor, fontFamily: 'Georgia, serif' }}>
                        {p.gan}
                      </div>
                      <div className="text-[10px] mt-1 space-x-1">
                        <span className="px-1.5 py-0.5 rounded-full bg-mystic-500/20 text-mystic-300">{p.ganYinYang}</span>
                        <span className="px-1.5 py-0.5 rounded-full" style={{ backgroundColor: `${elColor}20`, color: elColor }}>{p.ganElement}</span>
                      </div>
                    </div>
                    {/* Zhi row */}
                    <div className="p-3" style={{ background: `linear-gradient(135deg, ${elementColorMap[p.zhiElement] || '#666'}08, transparent)` }}>
                      <div className="text-[10px] text-mystic-400 mb-1">地支</div>
                      <div className="text-2xl font-bold text-mystic-200" style={{ fontFamily: 'Georgia, serif' }}>{p.zhi}</div>
                      <div className="text-[10px] mt-1">
                        <span className="px-1.5 py-0.5 rounded-full" style={{ backgroundColor: `${elementColorMap[p.zhiElement] || '#666'}20`, color: elementColorMap[p.zhiElement] || '#999' }}>{p.zhiElement}</span>
                      </div>
                    </div>
                    {/* Ten God + Nayin */}
                    <div className="px-2 pb-3 space-y-1">
                      <div className={`text-[10px] px-2 py-0.5 rounded-full ${
                        p.tenGod === '日主' ? 'bg-gold-500/20 text-gold-300 font-bold' : 'bg-mystic-500/20 text-mystic-300'
                      }`}>
                        {p.tenGod}
                      </div>
                      <div className="text-[9px] text-mystic-500">{p.nayin}</div>
                    </div>
                  </div>
                )
              })}
            </div>

            {/* Nayin summary */}
            <div className="mt-4 p-3 rounded-lg bg-mystic-800/30 text-center">
              <span className="text-xs text-mystic-400">纳音五行：</span>
              {result.pillars.map((p, i) => (
                <span key={i} className="text-xs text-mystic-300 ml-2">
                  {p.name} <span className="text-gold-400">{p.nayin}</span>
                  {i < 3 ? ' · ' : ''}
                </span>
              ))}
            </div>
          </GlassPanel>

          {/* ============ DAY MASTER DEEP ANALYSIS ============ */}
          <GlassPanel className="p-6" glow>
            <div className="flex flex-col md:flex-row gap-6">
              {/* Day Master Card */}
              <div className="shrink-0 text-center">
                <div className="w-24 h-24 mx-auto rounded-full flex items-center justify-center text-4xl font-bold mb-3"
                  style={{
                    background: `radial-gradient(circle, ${elementColorMap[result.dayElement]}30, ${elementColorMap[result.dayElement]}08)`,
                    color: elementColorMap[result.dayElement],
                    fontFamily: 'Georgia, serif',
                    border: `2px solid ${elementColorMap[result.dayElement]}40`
                  }}>
                  {result.dayGan}
                </div>
                <div className="text-lg font-bold text-white">{result.dayProfile?.title}</div>
                <div className="text-xs text-mystic-400 mt-1">
                  {result.dayElement} · {result.pillars[2].ganYinYang}性 · {result.dayMasterStrength}
                </div>
              </div>

              {/* Profile */}
              <div className="flex-1 space-y-3">
                <p className="text-mystic-200 text-sm leading-relaxed">{result.dayProfile?.nature}</p>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <div className="text-xs text-green-400 mb-1.5">✨ 核心优势</div>
                    <div className="flex flex-wrap gap-1">
                      {result.dayProfile?.strengths.map(s => (
                        <span key={s} className="px-2 py-0.5 rounded-full text-[10px] bg-green-500/10 text-green-300">{s}</span>
                      ))}
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-rose-400 mb-1.5">⚠️ 成长课题</div>
                    <div className="flex flex-wrap gap-1">
                      {result.dayProfile?.challenges.map(c => (
                        <span key={c} className="px-2 py-0.5 rounded-full text-[10px] bg-rose-500/10 text-rose-300">{c}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </GlassPanel>

          {/* ============ FIVE ELEMENTS BALANCE ============ */}
          <GlassPanel className="p-6">
            <h3 className="text-white font-bold text-lg mb-6 text-center">五行能量分布</h3>
            <div className="grid grid-cols-5 gap-3">
              {(['金','木','水','火','土'] as const).map(el => {
                const pct = result.elementDistribution[el] || 0
                const color = elementColorMap[el]
                return (
                  <div key={el} className="text-center">
                    <div className="text-3xl mb-2">{elementEmoji[el]}</div>
                    <div className="text-xs text-mystic-300 mb-2 font-medium">{el}</div>
                    {/* Vertical bar */}
                    <div className="w-8 h-32 mx-auto rounded-full bg-mystic-800/60 relative overflow-hidden mb-2">
                      <div
                        className="absolute bottom-0 w-full rounded-full transition-all duration-1000"
                        style={{ height: `${pct}%`, background: `linear-gradient(to top, ${color}, ${color}60)` }}
                      />
                    </div>
                    <div className="text-sm font-bold" style={{ color }}>{pct}%</div>
                    <div className="text-[10px] text-mystic-500">{result.elementCount[el] || 0}/8</div>
                  </div>
                )
              })}
            </div>

            {/* Element interpretation */}
            <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-3 text-center text-xs">
              <div className="p-3 rounded-lg bg-gold-500/8 border border-gold-400/15">
                <div className="text-mystic-400 mb-1">日主五行</div>
                <div className="text-gold-300 font-bold">{result.dayElement}</div>
              </div>
              <div className="p-3 rounded-lg bg-cosmic-500/8 border border-cosmic-400/15">
                <div className="text-mystic-400 mb-1">喜用神</div>
                <div className="text-cosmic-400 font-bold">{result.luckyElement}</div>
              </div>
              <div className="p-3 rounded-lg bg-rose-500/8 border border-rose-400/15">
                <div className="text-mystic-400 mb-1">五行最旺</div>
                <div className="text-rose-400 font-bold">{result.strongestElement}</div>
              </div>
              <div className="p-3 rounded-lg bg-emerald-500/8 border border-emerald-400/15">
                <div className="text-mystic-400 mb-1">需要补充</div>
                <div className="text-emerald-400 font-bold">{result.supplementElement}</div>
              </div>
            </div>
          </GlassPanel>

          {/* ============ TEN GODS TABLE ============ */}
          <GlassPanel className="p-6">
            <h3 className="text-white font-bold text-lg mb-4 text-center">十神格局</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mb-6">
              {result.pillars.map((p, i) => (
                <div key={i} className="p-3 rounded-lg bg-mystic-800/40 text-center">
                  <div className="text-[10px] text-mystic-400 mb-1">{p.name}</div>
                  <div className="text-gold-300 font-bold text-sm">{p.tenGod}</div>
                  <div className="text-[9px] text-mystic-400 mt-1">{p.ganZhi}</div>
                </div>
              ))}
            </div>

            {/* Unique ten gods summary */}
            <div className="space-y-2">
              {[...new Set(result.pillars.map(p => p.tenGod).filter(t => t !== '日主'))].map(tg => (
                <div key={tg} className="p-3 rounded-lg bg-mystic-800/30 flex gap-3">
                  <div className="shrink-0 w-14 text-center">
                    <div className="text-xs font-bold text-gold-300">{tg}</div>
                  </div>
                  <p className="text-mystic-300 text-xs leading-relaxed">{tenGodDescriptions[tg] || ''}</p>
                </div>
              ))}
            </div>
          </GlassPanel>

          {/* ============ SHENSHA STARS ============ */}
          {result.foundShensha.length > 0 && (
            <GlassPanel className="p-6">
              <h3 className="text-white font-bold text-lg mb-4 text-center flex items-center justify-center gap-2">
                <Sparkles className="w-5 h-5 text-gold-400" />
                神煞一览
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {result.foundShensha.map((ss, i) => (
                  <div key={i} className="p-4 rounded-lg bg-mystic-800/40 border border-mystic-500/15 hover:border-gold-400/20 transition-colors">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="px-2 py-0.5 rounded text-[10px] bg-gold-500/15 text-gold-400">{ss.pillar}</span>
                      <span className="text-white text-sm font-bold">{ss.name}</span>
                    </div>
                    <p className="text-mystic-400 text-xs leading-relaxed">{ss.meaning}</p>
                  </div>
                ))}
              </div>
            </GlassPanel>
          )}

          {/* ============ LUCK PILLARS TIMELINE ============ */}
          <GlassPanel className="p-6">
            <h3 className="text-white font-bold text-lg mb-2 text-center flex items-center justify-center gap-2">
              <TrendingUp className="w-5 h-5 text-gold-400" />
              大运流年
            </h3>
            <p className="text-mystic-400 text-xs text-center mb-6">
              起运年龄：{result.startAge}岁 · {result.gender === 'male' ? '阳男' : '阴女'}顺排
            </p>

            {/* Current year */}
            <div className="p-4 rounded-xl bg-gradient-to-r from-gold-500/10 to-mystic-600/20 border border-gold-400/20 mb-6">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-xs text-mystic-400 mb-1">当前流年 · {result.currentYear.year}年</div>
                  <div className="text-xl font-bold text-white" style={{ fontFamily: 'Georgia, serif' }}>
                    {result.currentYear.pillar}
                  </div>
                  <div className="text-xs text-mystic-300 mt-1">
                    {result.currentYear.tenGod} · {result.currentYear.element} · 流年运势 {result.currentYear.score}分
                  </div>
                </div>
                <div className="text-right">
                  <div className="w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold"
                    style={{
                      background: `radial-gradient(circle, ${elementColorMap[result.currentYear.element]}25, transparent)`,
                      color: elementColorMap[result.currentYear.element],
                    }}>
                    {result.currentYear.element}
                  </div>
                </div>
              </div>
            </div>

            {/* Luck pillar timeline */}
            <div className="relative">
              <div className="absolute left-0 right-0 top-6 h-0.5 bg-gradient-to-r from-mystic-600/50 via-gold-400/30 to-mystic-600/50" />
              <div className="grid grid-cols-4 md:grid-cols-8 gap-2 relative">
                {result.luckPillars.map((lp, i) => {
                  const isCurrent = result.currentYear.year >= Number(lp.years.split('-')[0]) && result.currentYear.year <= Number(lp.years.split('-')[1])
                  return (
                    <div key={i} className={`text-center p-3 rounded-xl transition-all ${
                      isCurrent ? 'bg-gold-500/15 border-2 border-gold-400/40 scale-105 shadow-lg shadow-gold-500/10' : 'bg-mystic-800/40 border border-mystic-500/10'
                    }`}>
                      <div className="text-[9px] text-mystic-400 mb-1">{lp.age}岁</div>
                      <div className="text-xs font-bold text-white" style={{ fontFamily: 'Georgia, serif' }}>{lp.ganZhi}</div>
                      <div className="text-[9px] mt-1" style={{ color: elementColorMap[lp.element] }}>{lp.element}</div>
                      <div className="text-[8px] text-mystic-500 mt-0.5">{lp.years}</div>
                      {isCurrent && <div className="text-[9px] text-gold-400 mt-1">← 当前</div>}
                    </div>
                  )
                })}
              </div>
            </div>
          </GlassPanel>

          {/* ============ LIFE AREA READINGS ============ */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <InfoCard icon={Heart} label="感情婚姻" color="text-rose-400" bg="bg-rose-500/5">
              {result.dayProfile?.love || ''}
            </InfoCard>
            <InfoCard icon={Briefcase} label="事业方向" color="text-cosmic-400" bg="bg-cosmic-500/5">
              {result.dayProfile?.career || ''}
            </InfoCard>
            <InfoCard icon={Coins} label="财运分析" color="text-gold-400" bg="bg-gold-500/5">
              {result.dayProfile?.wealth || ''}
            </InfoCard>
            <InfoCard icon={Activity} label="健康提示" color="text-emerald-400" bg="bg-emerald-500/5">
              {result.dayProfile?.health || ''}
            </InfoCard>
          </div>

          {/* ============ LUCKY GUIDE ============ */}
          <GlassPanel className="p-6">
            <h3 className="text-white font-bold text-lg mb-6 text-center flex items-center justify-center gap-2">
              <Shield className="w-5 h-5 text-gold-400" />
              幸运指南
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="text-center p-4 rounded-xl bg-mystic-800/40">
                <Palette className="w-6 h-6 mx-auto mb-2" style={{ color: elementColorMap[result.supplementElement] }} />
                <div className="text-xs text-mystic-400 mb-1">幸运色</div>
                <div className="text-sm font-bold" style={{ color: elementColorMap[result.supplementElement] }}>
                  {{'木':'翠绿·青色','火':'红色·橙色','土':'黄色·棕色','金':'白色·金色','水':'蓝色·黑色'}[result.supplementElement]}
                </div>
              </div>
              <div className="text-center p-4 rounded-xl bg-mystic-800/40">
                <Hash className="w-6 h-6 mx-auto mb-2 text-cosmic-400" />
                <div className="text-xs text-mystic-400 mb-1">幸运数字</div>
                <div className="text-sm font-bold text-cosmic-400">
                  {{'木':'3·8','火':'2·7','土':'5·0','金':'4·9','水':'1·6'}[result.supplementElement]}
                </div>
              </div>
              <div className="text-center p-4 rounded-xl bg-mystic-800/40">
                <MapPin className="w-6 h-6 mx-auto mb-2 text-emerald-400" />
                <div className="text-xs text-mystic-400 mb-1">吉利方位</div>
                <div className="text-sm font-bold text-emerald-400">
                  {{'木':'东方·东南','火':'南方','土':'中央·西南','金':'西方·西北','水':'北方'}[result.supplementElement]}
                </div>
              </div>
              <div className="text-center p-4 rounded-xl bg-mystic-800/40">
                <Zap className="w-6 h-6 mx-auto mb-2 text-gold-400" />
                <div className="text-xs text-mystic-400 mb-1">宜补充</div>
                <div className="text-sm font-bold text-gold-400">{result.supplementElement}元素能量</div>
              </div>
            </div>
          </GlassPanel>

          {/* ============ LUCK PILLAR DETAIL ============ */}
          <GlassPanel className="p-6">
            <h3 className="text-white font-bold text-lg mb-6 text-center flex items-center justify-center gap-2">
              <TrendingUp className="w-5 h-5 text-gold-400" />
              大运详细解读
            </h3>
            <div className="space-y-3">
              {result.luckPillars.slice(0, 4).map((lp, i) => {
                const isCurrent = result.currentYear.year >= Number(lp.years.split('-')[0]) && result.currentYear.year <= Number(lp.years.split('-')[1])
                const fortunes = [
                  `${lp.ganZhi}大运，${lp.element}运主导。此十年是你${i === 0 ? '奠定基础' : i === 1 ? '展现才华' : i === 2 ? '收获成果' : '沉淀智慧'}的关键时期。`,
                  `大运天干${lp.stem}（${stemElement[lp.stem]}），地支${lp.branch}（${branchElement[lp.branch]}），${i % 2 === 0 ? '天干透出利于外部机遇' : '地支藏气利于内在积累'}。`,
                ]
                return (
                  <div key={i} className={`p-4 rounded-xl ${isCurrent ? 'bg-gold-500/8 border border-gold-400/30' : 'bg-mystic-800/30 border border-mystic-500/10'}`}>
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-gold-300">{lp.age}-{lp.age + 9}岁</span>
                        <span className="text-xs text-mystic-400">{lp.years}</span>
                        {isCurrent && <span className="px-2 py-0.5 rounded-full text-[10px] bg-gold-500/20 text-gold-400">当前大运</span>}
                      </div>
                      <span className="text-sm font-bold text-white" style={{ fontFamily: 'Georgia, serif' }}>{lp.ganZhi}</span>
                    </div>
                    <p className="text-mystic-300 text-xs leading-relaxed">{fortunes[0]}</p>
                    <p className="text-mystic-400 text-xs leading-relaxed mt-1">{fortunes[1]}</p>
                  </div>
                )
              })}
            </div>
          </GlassPanel>

          {/* ============ EXTENDED LIFE AREAS ============ */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <GlassPanel className="p-5">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-xl bg-purple-500/5 flex items-center justify-center">
                  <Sparkles className="w-5 h-5 text-purple-400" />
                </div>
                <h4 className="text-white font-bold">五行调理方案</h4>
              </div>
              <p className="text-mystic-300 text-sm leading-relaxed">
                你的日主为{result.dayElement}，当前五行中{result.strongestElement}最旺、{result.weakestElement}偏弱。
                建议多接触与<span className="text-gold-300">{result.supplementElement}</span>相关的事物——
                {{'木':'多亲近大自然，养绿植，穿戴绿色或青色衣物，朝东方发展。','火':'多接触光源，使用红色饰品，保持运动习惯，朝南方发展。','土':'多接触大地，穿戴黄色棕色，稳定作息，居家布置暖色调。','金':'使用金属器具，穿戴白色金色，练习深呼吸养肺，朝西方发展。','水':'多饮水，穿戴蓝黑色系，靠近水源，练习冥想静心，朝北方发展。'}[result.supplementElement]}
                避免{{'木':'金','火':'水','土':'木','金':'火','水':'土'}[result.supplementElement]}元素过度，保持五行平衡是健康与运势的基础。
              </p>
            </GlassPanel>

            <GlassPanel className="p-5">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-xl bg-amber-500/5 flex items-center justify-center">
                  <Zap className="w-5 h-5 text-amber-400" />
                </div>
                <h4 className="text-white font-bold">贵人方位指引</h4>
              </div>
              <p className="text-mystic-300 text-sm leading-relaxed">
                根据你的八字格局，天乙贵人落在{result.foundShensha.find(s => s.name === '天乙贵人')?.pillar || '命局之中'}，
                贵人多在{['北方','南方','东方','西方','东南','西北'][Math.abs(result.birthInfo.year) % 6]}方出现。
                适合与日主为<span className="text-gold-300">{generateCycle[result.dayElement] || '水'}</span>（生你）或
                <span className="text-gold-300">{result.supplementElement}</span>（补你）五行的人合作。
                你命带{result.foundShensha.map(s => s.name).join('、') || '多个吉星'}，这些神煞在你的命局中发挥着独特的能量。
              </p>
            </GlassPanel>

            <GlassPanel className="p-5">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-xl bg-red-500/5 flex items-center justify-center">
                  <Activity className="w-5 h-5 text-red-400" />
                </div>
                <h4 className="text-white font-bold">健康隐患预警</h4>
              </div>
              <p className="text-mystic-300 text-sm leading-relaxed">
                八字中{result.strongestElement}过旺，需注意{{'木':'肝胆、筋骨方面的问题，避免长期熬夜和过量饮酒。','火':'心脑血管和眼部健康，保持情绪稳定，避免暴怒和过度亢奋。','土':'脾胃消化系统，规律饮食，避免过度思虑和久坐。','金':'肺部和呼吸系统，注意空气质量，适当进行有氧运动。','水':'肾脏和泌尿系统，注意保暖，避免长期处于寒冷潮湿环境。'}[result.strongestElement]}
                {result.weakestElement}元素偏弱，应加强{{'木':'绿色蔬果摄入，多做拉伸运动。','火':'适当日晒和运动，保持积极心态。','土':'规律饮食作息，增加根茎类食物。','金':'深呼吸练习，增加白色食物摄入。','水':'多喝水，保证充足睡眠，适当游泳。'}[result.weakestElement]}
              </p>
            </GlassPanel>

            <GlassPanel className="p-5">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-xl bg-rose-500/5 flex items-center justify-center">
                  <Heart className="w-5 h-5 text-rose-400" />
                </div>
                <h4 className="text-white font-bold">合婚配对参考</h4>
              </div>
              <p className="text-mystic-300 text-sm leading-relaxed">
                你的日柱为{result.dayPillar}，根据八字合婚原理，与日柱为
                {(() => {
                  const dsIdx = (result.birthInfo.year + result.birthInfo.month + result.birthInfo.day) % 10
                  const dbIdx = (result.birthInfo.year + result.birthInfo.month + 3) % 12
                  return `${heavenlyStems[(dsIdx + 4) % 10]}${earthlyBranches[dbIdx]}`
                })()}
                之人最为契合。日主{result.dayElement}者，配{generateCycle[result.dayElement] || '水'}日主之人最为相生。
                当然，合婚需综合双方八字全局来看，以上仅为简单参考。真正的缘分需要双方共同的用心经营。
              </p>
            </GlassPanel>
          </div>
        </>
      )}
    </div>
  )
}
