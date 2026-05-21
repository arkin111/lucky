import { useState } from 'react'
import { Brain, ChevronRight } from 'lucide-react'
import GlassPanel from '../../components/ui/GlassPanel'
import Button from '../../components/ui/Button'

interface Question {
  q: string
  options: { label: string; score: number }[]
}

const mbtiQuestions: Question[] = [
  { q: '参加社交聚会后，你通常感到：', options: [{ label: '精力充沛', score: 1 }, { label: '需要独处恢复', score: 0 }] },
  { q: '处理问题时，你更依赖：', options: [{ label: '具体事实和经验', score: 0 }, { label: '直觉和灵感', score: 1 }] },
  { q: '做决定时，你更看重：', options: [{ label: '逻辑和公平', score: 0 }, { label: '人和与情感', score: 1 }] },
  { q: '日常生活中，你更喜欢：', options: [{ label: '计划有序', score: 0 }, { label: '灵活随性', score: 1 }] },
  { q: '面对新任务，你会：', options: [{ label: '先思考再行动', score: 1 }, { label: '边做边调整', score: 0 }] },
]

export default function PsychTest() {
  const [testType, setTestType] = useState<'mbti' | 'emotion' | null>(null)
  const [currentQ, setCurrentQ] = useState(0)
  const [answers, setAnswers] = useState<number[]>([])
  const [result, setResult] = useState<string | null>(null)

  const startTest = (type: 'mbti' | 'emotion') => {
    setTestType(type)
    setCurrentQ(0)
    setAnswers([])
    setResult(null)
  }

  const answer = (score: number) => {
    const newAnswers = [...answers, score]
    setAnswers(newAnswers)
    if (newAnswers.length < 5) {
      setCurrentQ(prev => prev + 1)
    } else {
      const e_i = newAnswers[0] + newAnswers[4]
      const s_n = newAnswers[1]
      const t_f = newAnswers[2]
      const j_p = newAnswers[3]
      const type = `${e_i >= 1 ? 'E' : 'I'}${s_n >= 1 ? 'N' : 'S'}${t_f >= 1 ? 'F' : 'T'}${j_p >= 1 ? 'P' : 'J'}`
      setResult(type)
    }
  }

  const typeDescriptions: Record<string, { name: string; desc: string }> = {
    'ENFP': { name: '追梦者', desc: '热情洋溢、充满创意、善于发现可能性。你拥有极强的感染力，是天生的激励者。' },
    'INTJ': { name: '战略家', desc: '独立思考、善于规划、追求卓越。你拥有强大的系统思维能力，是天生的战略家。' },
    'INFP': { name: '治愈者', desc: '理想主义、富有同情心、忠于价值观。你的内心世界丰富多彩，是天生的心灵治愈者。' },
    'INFJ': { name: '提倡者', desc: '洞察深刻、富有使命感、善解人意。你总是能看到事物背后的深层意义。' },
    'ENTP': { name: '辩论家', desc: '思维敏捷、好奇心强、善于创新。你喜欢挑战常规，是天生的问题解决者。' },
    'ISFJ': { name: '守护者', desc: '细心体贴、忠诚可靠、注重细节。你是温暖而坚韧的存在，默默守护身边的人。' },
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 space-y-8">
      <div className="text-center">
        <h1 className="text-3xl font-bold gradient-text mb-2" style={{ fontFamily: 'Georgia, serif' }}>心理测评</h1>
        <p className="text-mystic-400 text-sm">了解自己，是探索命运的第一步</p>
      </div>

      {!testType ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <GlassPanel className="p-6 hover:scale-105 transition-transform cursor-pointer" onClick={() => startTest('mbti')}>
            <Brain className="w-10 h-10 text-cosmic-400 mx-auto mb-4" />
            <h3 className="text-lg font-bold text-white mb-2">MBTI 性格类型</h3>
            <p className="text-sm text-mystic-400 mb-4">16种人格类型测评，发现你的核心性格特质与天赋优势。</p>
            <div className="flex items-center text-gold-400 text-sm">
              开始测试 <ChevronRight className="w-4 h-4" />
            </div>
          </GlassPanel>

          <GlassPanel className="p-6 hover:scale-105 transition-transform cursor-pointer" onClick={() => startTest('emotion')}>
            <Brain className="w-10 h-10 text-rose-400 mx-auto mb-4" />
            <h3 className="text-lg font-bold text-white mb-2">情绪状态评估</h3>
            <p className="text-sm text-mystic-400 mb-4">评估当前情绪健康状态，获取个性化调节建议。</p>
            <div className="flex items-center text-gold-400 text-sm">
              开始测试 <ChevronRight className="w-4 h-4" />
            </div>
          </GlassPanel>
        </div>
      ) : result ? (
        <GlassPanel className="p-8 text-center" glow>
          <div className="text-5xl font-bold gradient-text mb-4">{result}</div>
          <h3 className="text-xl text-white font-bold mb-4">
            {typeDescriptions[result]?.name || '独特型'}
          </h3>
          <p className="text-mystic-200 leading-relaxed mb-6">
            {typeDescriptions[result]?.desc || '你拥有独一无二的人格特质组合。'}
          </p>

          {result && (
            <div className="grid grid-cols-2 gap-3 mb-6 text-left">
              {[
                { label: result[0] === 'E' ? '外向 (E)' : '内向 (I)', desc: result[0] === 'E' ? '从社交中获取能量' : '从独处中获取能量' },
                { label: result[1] === 'N' ? '直觉 (N)' : '实感 (S)', desc: result[1] === 'N' ? '关注模式和可能性' : '关注具体事实' },
                { label: result[2] === 'F' ? '感性 (F)' : '理性 (T)', desc: result[2] === 'F' ? '以情感和价值观做决定' : '以逻辑和分析做决定' },
                { label: result[3] === 'P' ? '感知 (P)' : '判断 (J)', desc: result[3] === 'P' ? '灵活开放的生活方式' : '计划有序的生活方式' },
              ].map(item => (
                <div key={item.label} className="p-3 rounded-lg bg-mystic-800/40">
                  <div className="text-sm text-gold-300 font-medium">{item.label}</div>
                  <div className="text-xs text-mystic-400 mt-1">{item.desc}</div>
                </div>
              ))}
            </div>
          )}

          <Button variant="ghost" onClick={() => setTestType(null)}>返回选择测试</Button>
        </GlassPanel>
      ) : (
        <GlassPanel className="p-8">
          <div className="text-center mb-6">
            <div className="text-sm text-mystic-400 mb-2">问题 {currentQ + 1} / 5</div>
            <div className="w-full h-1 bg-mystic-700 rounded-full mb-6">
              <div className="h-1 bg-gold-400 rounded-full transition-all" style={{ width: `${((currentQ + 1) / 5) * 100}%` }} />
            </div>
            <h3 className="text-lg text-white font-bold mb-6">{mbtiQuestions[currentQ].q}</h3>
          </div>
          <div className="flex flex-col gap-3">
            {mbtiQuestions[currentQ].options.map((opt, i) => (
              <button
                key={i}
                onClick={() => answer(opt.score)}
                className="w-full p-4 rounded-xl border border-mystic-500/20 text-mystic-200 hover:border-gold-400/40 hover:bg-mystic-500/15 transition-all text-left text-sm"
              >
                {opt.label}
              </button>
            ))}
          </div>
        </GlassPanel>
      )}
    </div>
  )
}
