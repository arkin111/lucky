import { useState } from 'react'
import { Heart, Users, Baby, Sparkles } from 'lucide-react'
import GlassPanel from '../../components/ui/GlassPanel'
import Button from '../../components/ui/Button'
import Input from '../../components/ui/Input'
import Select from '../../components/ui/Select'
import { zodiacSigns } from '../../data/constants'

export default function Compatibility() {
  const [mode, setMode] = useState<'love' | 'team' | 'family'>('love')
  const [name1, setName1] = useState('')
  const [name2, setName2] = useState('')
  const [birth1, setBirth1] = useState('')
  const [birth2, setBirth2] = useState('')
  const [result, setResult] = useState(false)

  const score = Math.floor(Math.random() * 30) + 65

  const modeInfo = {
    love: { icon: Heart, title: '情侣合盘', desc: '分析两人的性格匹配度与感情发展趋势' },
    team: { icon: Users, title: '团队合盘', desc: '评估团队成员间的协作潜力与互补关系' },
    family: { icon: Baby, title: '亲子合盘', desc: '了解父母与孩子的天赋契合度与教育方向' },
  }

  const info = modeInfo[mode]

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 space-y-8">
      <div className="text-center">
        <h1 className="text-3xl font-bold gradient-text mb-2" style={{ fontFamily: 'Georgia, serif' }}>缘分合盘</h1>
        <p className="text-mystic-400 text-sm">探索人与人之间的能量连接</p>
      </div>

      {/* Mode Tabs */}
      <div className="flex justify-center gap-2">
        {(['love', 'team', 'family'] as const).map(m => (
          <button
            key={m}
            onClick={() => { setMode(m); setResult(false) }}
            className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${
              mode === m ? 'bg-rose-500/20 text-rose-300 border border-rose-400/30' : 'text-mystic-300'
            }`}
          >
            {{ love: '情侣', team: '团队', family: '亲子' }[m]}
          </button>
        ))}
      </div>

      {/* Info Banner */}
      <GlassPanel className="p-5 flex items-center gap-4">
        <info.icon className="w-10 h-10 text-rose-400" />
        <div>
          <h3 className="text-white font-bold">{info.title}</h3>
          <p className="text-sm text-mystic-400">{info.desc}</p>
        </div>
      </GlassPanel>

      {/* Input */}
      <GlassPanel className="p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-3">
            <h4 className="text-white text-sm font-medium">第一位</h4>
            <Input label="姓名/昵称" value={name1} onChange={setName1} placeholder="如：张三" />
            <Input label="出生日期" type="date" value={birth1} onChange={setBirth1} />
          </div>
          <div className="space-y-3">
            <h4 className="text-white text-sm font-medium">第二位</h4>
            <Input label="姓名/昵称" value={name2} onChange={setName2} placeholder="如：李四" />
            <Input label="出生日期" type="date" value={birth2} onChange={setBirth2} />
          </div>
        </div>
        <Button variant="gold" className="w-full mt-6" onClick={() => setResult(true)}>
          <Sparkles className="w-4 h-4 inline mr-1" />
          开始合盘分析
        </Button>
      </GlassPanel>

      {result && (
        <GlassPanel className="p-8 text-center" glow>
          <Heart className="w-12 h-12 text-rose-400 mx-auto mb-4" />
          <div className="text-5xl font-bold gradient-text mb-2">{score}%</div>
          <p className="text-mystic-300 mb-6">综合匹配指数</p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
            {[
              { label: '性格契合', value: Math.floor(Math.random() * 25) + 70 },
              { label: '沟通模式', value: Math.floor(Math.random() * 30) + 60 },
              { label: '价值观', value: Math.floor(Math.random() * 25) + 68 },
              { label: '发展潜力', value: Math.floor(Math.random() * 30) + 65 },
            ].map(item => (
              <div key={item.label} className="p-3 rounded-lg bg-mystic-800/60">
                <div className="text-2xl font-bold text-gold-300">{item.value}%</div>
                <div className="text-xs text-mystic-400 mt-1">{item.label}</div>
              </div>
            ))}
          </div>

          <div className="text-left p-4 rounded-lg bg-mystic-800/40">
            <p className="text-mystic-200 text-sm leading-relaxed">
              {name1 || 'TA'}与{name2 || 'TA'}的合盘分析显示，双方在核心能量层面存在良好的互动关系。
              通过深入分析出生星盘与八字能量场，发现两人在{['情感表达', '事业发展', '人生价值观', '沟通方式'][Math.floor(Math.random() * 4)]}方面存在显著的共鸣。
              建议双方更多关注彼此的核心需求，在差异中寻找互补。
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-6">
            {[
              { label:'沟通建议', text:'多用"我感受"句式表达需求，避免指责性语言。每周安排一次深度交流时间。' },
              { label:'相处模式', text:'双方在行动力和价值观方面互补，适合"一人主导、一人配合"的协作模式。' },
              { label:'发展前景', text:'随着相互了解的加深，默契度将持续提升。核心在于持续投入和共同成长。' },
              { label:'注意事项', text:'在财务决策和家庭规划方面需充分沟通，避免因金钱观差异产生分歧。' },
            ].map(item => (
              <div key={item.label} className="p-3 rounded-lg bg-mystic-800/30 text-left">
                <div className="text-gold-400 text-xs font-medium mb-1">{item.label}</div>
                <p className="text-mystic-300 text-xs leading-relaxed">{item.text}</p>
              </div>
            ))}
          </div>
        </GlassPanel>
      )}
    </div>
  )
}
