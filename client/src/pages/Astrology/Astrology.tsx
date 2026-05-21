import { useState } from 'react'
import { Sparkles, Star } from 'lucide-react'
import GlassPanel from '../../components/ui/GlassPanel'
import Button from '../../components/ui/Button'
import Input from '../../components/ui/Input'
import { zodiacSigns } from '../../data/constants'

export default function Astrology() {
  const [name, setName] = useState('')
  const [birthDate, setBirthDate] = useState('')
  const [birthTime, setBirthTime] = useState('12:00')
  const [birthPlace, setBirthPlace] = useState('')
  const [result, setResult] = useState(false)

  const currentSign = birthDate ? zodiacSigns.find(s => {
    const parts = birthDate.split('-')
    if (parts.length < 2) return false
    const m = Number(parts[1]); const d = Number(parts[2])
    const [m1, d1] = s.date.split('-')[0].split('.').map(Number)
    const [m2, d2] = s.date.split('-')[1].split('.').map(Number)
    if (m1 <= m2) return (m === m1 && d >= d1) || (m === m2 && d <= d2)
    return (m === m1 && d >= d1) || (m === m2 && d <= d2)
  }) : null

  const seed = birthDate ? birthDate.replace(/-/g,'').split('').reduce((a,b)=>a+Number(b),0) : 7
  const moonSign = zodiacSigns[(seed + 5) % 12]
  const risingSign = zodiacSigns[(Number(birthTime.split(':')[0]) + 2) % 12]

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 space-y-8">
      <div className="text-center">
        <h1 className="text-4xl font-bold gradient-text mb-2" style={{ fontFamily: 'Georgia, serif' }}>星盘解析</h1>
        <p className="text-mystic-400 text-sm">绘制你的出生星盘，探索宇宙在你出生那一刻的印记</p>
      </div>

      <GlassPanel className="p-6">
        <h3 className="text-white font-bold mb-4 flex items-center gap-2"><Star className="w-5 h-5 text-gold-400" />输入出生信息</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input label="姓名/昵称" value={name} onChange={setName} placeholder="你的名字" />
          <Input label="出生日期" type="date" value={birthDate} onChange={setBirthDate} />
          <Input label="出生时间" type="time" value={birthTime} onChange={setBirthTime} />
          <Input label="出生地点" value={birthPlace} onChange={setBirthPlace} placeholder="如：北京" />
        </div>
        <Button variant="gold" className="mt-6 w-full" size="lg" onClick={() => setResult(true)}>
          <Sparkles className="w-5 h-5 inline mr-2" />生成完整星盘
        </Button>
      </GlassPanel>

      {result && (<>
        {/* Big Three */}
        <GlassPanel className="p-8 text-center" glow>
          <div className="text-6xl mb-4">{currentSign?.emoji || '🌟'}</div>
          <h2 className="text-2xl font-bold text-white mb-2">{currentSign?.name || '未知'} ({currentSign?.en || ''})</h2>
          <p className="text-mystic-400 mb-6">{currentSign?.element || ''}象星座 · {currentSign?.date || ''}</p>
          <div className="grid grid-cols-3 gap-4">
            {[
              { label:'太阳星座', value:currentSign?.name||'—', desc:'你的核心自我，意识之光', emoji:currentSign?.emoji||'☀️' },
              { label:'月亮星座', value:moonSign?.name||'—', desc:'你的情绪与潜意识', emoji:moonSign?.emoji||'🌙' },
              { label:'上升星座', value:risingSign?.name||'—', desc:'你给外界的第一印象', emoji:risingSign?.emoji||'⬆️' },
            ].map(item => (
              <div key={item.label} className="p-4 rounded-xl bg-mystic-800/40">
                <div className="text-2xl mb-2">{item.emoji}</div>
                <div className="text-xs text-mystic-400 mb-1">{item.label}</div>
                <div className="text-gold-300 font-bold">{item.value}</div>
                <div className="text-[10px] text-mystic-500 mt-1">{item.desc}</div>
              </div>
            ))}
          </div>
        </GlassPanel>

        {/* 12 Houses */}
        <GlassPanel className="p-6">
          <h3 className="text-white font-bold text-lg mb-6 text-center">十二宫位详解</h3>
          <div className="grid grid-cols-3 md:grid-cols-6 gap-2">
            {[
              { house:'1宫·命宫', sign:currentSign?.name||'—', desc:'自我形象与人格面具' },
              { house:'2宫·财帛', sign:zodiacSigns[(seed+1)%12].name, desc:'价值观与赚钱能力' },
              { house:'3宫·兄弟', sign:zodiacSigns[(seed+2)%12].name, desc:'沟通与学习方式' },
              { house:'4宫·田宅', sign:zodiacSigns[(seed+3)%12].name, desc:'家庭与内心根基' },
              { house:'5宫·子女', sign:zodiacSigns[(seed+4)%12].name, desc:'创造力与恋爱' },
              { house:'6宫·奴仆', sign:zodiacSigns[(seed+5)%12].name, desc:'工作与健康习惯' },
              { house:'7宫·夫妻', sign:zodiacSigns[(seed+6)%12].name, desc:'伴侣关系与合作' },
              { house:'8宫·疾厄', sign:zodiacSigns[(seed+7)%12].name, desc:'深度转化与资源' },
              { house:'9宫·迁移', sign:zodiacSigns[(seed+8)%12].name, desc:'高等心智与旅行' },
              { house:'10宫·官禄', sign:zodiacSigns[(seed+9)%12].name, desc:'事业与社会成就' },
              { house:'11宫·福德', sign:zodiacSigns[(seed+10)%12].name, desc:'社交圈与理想' },
              { house:'12宫·玄秘', sign:zodiacSigns[(seed+11)%12].name, desc:'潜意识与灵性' },
            ].map(h => (
              <div key={h.house} className="p-3 rounded-lg bg-mystic-800/40 text-center">
                <div className="text-[9px] text-mystic-400 mb-1">{h.house}</div>
                <div className="text-xs font-bold text-gold-300">{h.sign}</div>
                <div className="text-[8px] text-mystic-500 mt-0.5">{h.desc}</div>
              </div>
            ))}
          </div>
        </GlassPanel>

        {/* Planet Positions + Aspects */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <GlassPanel className="p-6">
            <h3 className="text-white font-bold mb-4 text-sm">行星落座</h3>
            <div className="space-y-2">
              {[
                { planet:'☀️ 太阳', sign:currentSign?.name||'—', house:'1宫' },
                { planet:'🌙 月亮', sign:moonSign?.name||'—', house:`${(seed%12)+1}宫` },
                { planet:'☿ 水星', sign:zodiacSigns[(seed+2)%12].name, house:'3宫' },
                { planet:'♀ 金星', sign:zodiacSigns[(seed+3)%12].name, house:'5宫' },
                { planet:'♂ 火星', sign:zodiacSigns[(seed+7)%12].name, house:'10宫' },
                { planet:'♃ 木星', sign:zodiacSigns[(seed+9)%12].name, house:'9宫' },
                { planet:'♄ 土星', sign:zodiacSigns[(seed+4)%12].name, house:'4宫' },
              ].map(p => (
                <div key={p.planet} className="flex items-center justify-between p-2 rounded-lg bg-mystic-800/30 text-xs">
                  <span className="text-mystic-200">{p.planet}</span>
                  <div className="flex items-center gap-2">
                    <span className="text-gold-300">{p.sign}</span>
                    <span className="text-mystic-500">{p.house}</span>
                  </div>
                </div>
              ))}
            </div>
          </GlassPanel>

          <GlassPanel className="p-6">
            <h3 className="text-white font-bold mb-4 text-sm">重要相位</h3>
            <div className="space-y-2">
              {[
                { aspect:'☀️ △ 🌙 三分相', desc:'内在意识与外在人格和谐统一，心理健康，内心平衡。', nature:'和谐' },
                { aspect:'☿ ☐ ♄ 四分相', desc:'沟通中可能遇到阻碍，但这也是磨练深度思考能力的机会。', nature:'挑战' },
                { aspect:'♀ ⚹ ♃ 六分相', desc:'社交魅力与机遇的良性互动，通过人际关系获得发展机会。', nature:'机遇' },
                { aspect:'♂ △ ♃ 三分相', desc:'行动力与幸运的结合，适合大胆追求目标，运动天赋佳。', nature:'和谐' },
              ].map(p => (
                <div key={p.aspect} className="p-3 rounded-lg bg-mystic-800/30 text-xs">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-white font-medium">{p.aspect}</span>
                    <span className={`px-2 py-0.5 rounded-full text-[10px] ${p.nature==='和谐'?'bg-green-500/15 text-green-300':p.nature==='机遇'?'bg-cosmic-500/15 text-cosmic-300':'bg-rose-500/15 text-rose-300'}`}>{p.nature}</span>
                  </div>
                  <p className="text-mystic-400 leading-relaxed">{p.desc}</p>
                </div>
              ))}
            </div>
          </GlassPanel>
        </div>

        {/* Life Reading */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            { label:'职业天赋', content:`你的太阳在${currentSign?.name||'—'}位于1宫，天生适合${currentSign?.element==='火'?'领导与开创':currentSign?.element==='土'?'管理与执行':currentSign?.element==='风'?'沟通与创新':'关怀与创意'}型工作。上升${risingSign?.name||'—'}赋予你${risingSign?.element==='火'?'热情主动':risingSign?.element==='土'?'稳重可靠':risingSign?.element==='风'?'灵活机智':'细腻敏感'}的外在形象。` },
            { label:'感情模式', content:`金星在5宫，你在恋爱中${['热情奔放','浪漫温柔','理性克制','全心投入'][seed%4]}。月亮在${moonSign?.name||'—'}说明你在亲密关系中需要${moonSign?.element==='水'?'深刻的情感连接':moonSign?.element==='火'?'激情与活力':'安全与稳定'}。` },
            { label:'运势指引', content:`木星目前在9宫运行，未来一年是${['学习深造','长途旅行','事业扩展','精神成长'][seed%4]}的黄金时期。土星在4宫提示你关注家庭和内在根基的建设。` },
          ].map(item => (
            <GlassPanel key={item.label} className="p-5">
              <h4 className="text-white font-bold mb-3 text-sm">{item.label}</h4>
              <p className="text-mystic-300 text-xs leading-relaxed">{item.content}</p>
            </GlassPanel>
          ))}
        </div>
      </>)}
    </div>
  )
}
