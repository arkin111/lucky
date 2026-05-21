import { useState, useRef, useEffect } from 'react'
import { Send, Bot, User, Sparkles, Loader2 } from 'lucide-react'
import GlassPanel from '../../components/ui/GlassPanel'
import Button from '../../components/ui/Button'

const mockReplies = [
  '让我为你抽一张塔罗牌... 逆位"命运之轮"出现了，这代表你当前可能正处于一个转折期。旧的循环即将结束，新的篇章正在开启。建议你不要抗拒变化，顺势而为。',
  '从你的能量场来看，近期你的创造力正处于高峰期。木星在你的第五宫运行，这是开展新项目和表达自我的绝佳时机。',
  '根据八字分析，你的日主为甲木，正值春季木旺之时，运势整体向好。但需要注意申金冲克，在决策时多听取他人意见。',
  '我感应到你心中有一个悬而未决的问题。静下心来，深呼吸三次，答案其实已经在你心中了。有时候我们需要的不只是一个答案，而是确认自己的勇气。',
  '紫微斗数中，你的命宫主星为天相，辅星有天魁。这说明你天生具有协调能力和贵人运。今年流年走到财帛宫，财务管理方面需要多加留意。',
]

const roles = [
  { name: '塔罗师', emoji: '🃏', desc: '擅长塔罗牌解读' },
  { name: '命理师', emoji: '☯', desc: '精通八字紫微' },
  { name: '占星师', emoji: '🌟', desc: '专业星盘解析' },
  { name: '心灵导师', emoji: '💜', desc: '情绪疏导与指引' },
]

interface Message {
  role: 'user' | 'assistant'
  content: string
}

export default function AIChat() {
  const [messages, setMessages] = useState<Message[]>([
    { role: 'assistant', content: '你好，我是灵枢AI助手。我可以帮你解读命运趋势、塔罗占卜、梦境分析，或是倾听你的心事。今天想探索些什么呢？' },
  ])
  const [input, setInput] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [selectedRole, setSelectedRole] = useState('塔罗师')
  const messagesEndRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const send = () => {
    if (!input.trim() || isLoading) return
    const userMsg: Message = { role: 'user', content: input }
    setMessages(prev => [...prev, userMsg])
    setInput('')
    setIsLoading(true)

    setTimeout(() => {
      const reply = mockReplies[Math.floor(Math.random() * mockReplies.length)]
      setMessages(prev => [...prev, { role: 'assistant', content: reply }])
      setIsLoading(false)
    }, 1500 + Math.random() * 1500)
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 space-y-6">
      <div className="text-center">
        <h1 className="text-3xl font-bold gradient-text mb-2" style={{ fontFamily: 'Georgia, serif' }}>AI 智能占卜</h1>
        <p className="text-mystic-400 text-sm">与AI命理助手对话，获取专属解读</p>
      </div>

      {/* Role Selector */}
      <div className="flex justify-center gap-2 flex-wrap">
        {roles.map(r => (
          <button
            key={r.name}
            onClick={() => setSelectedRole(r.name)}
            className={`px-4 py-2 rounded-lg text-sm transition-all ${
              selectedRole === r.name
                ? 'bg-mystic-500/30 border border-gold-400/40 text-white'
                : 'text-mystic-300 hover:bg-mystic-500/15'
            }`}
          >
            <span className="mr-1">{r.emoji}</span>
            {r.name}
          </button>
        ))}
      </div>

      {/* Chat Area */}
      <GlassPanel className="p-4 h-[500px] flex flex-col">
        <div className="flex-1 overflow-y-auto space-y-4 mb-4 pr-2">
          {messages.map((msg, i) => (
            <div key={i} className={`flex gap-3 ${msg.role === 'user' ? 'justify-end' : ''}`}>
              {msg.role === 'assistant' && (
                <div className="w-8 h-8 rounded-full bg-mystic-500/30 flex items-center justify-center shrink-0">
                  <Bot className="w-4 h-4 text-gold-400" />
                </div>
              )}
              <div
                className={`max-w-[75%] px-4 py-3 rounded-2xl text-sm leading-relaxed ${
                  msg.role === 'user'
                    ? 'bg-gold-500/15 border border-gold-400/20 text-mystic-100'
                    : 'bg-mystic-800/60 text-mystic-200'
                }`}
              >
                {msg.content}
              </div>
              {msg.role === 'user' && (
                <div className="w-8 h-8 rounded-full bg-mystic-600/30 flex items-center justify-center shrink-0">
                  <User className="w-4 h-4 text-mystic-300" />
                </div>
              )}
            </div>
          ))}
          {isLoading && (
            <div className="flex gap-3">
              <div className="w-8 h-8 rounded-full bg-mystic-500/30 flex items-center justify-center shrink-0">
                <Bot className="w-4 h-4 text-gold-400" />
              </div>
              <div className="px-4 py-3 rounded-2xl bg-mystic-800/60">
                <Loader2 className="w-4 h-4 text-gold-400 animate-spin" />
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        <div className="flex gap-2">
          <input
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && send()}
            placeholder="输入你的问题..."
            className="flex-1 px-4 py-3 rounded-xl bg-mystic-800/60 border border-mystic-500/30 text-white placeholder:text-mystic-400 focus:outline-none focus:border-gold-400/50 transition-all text-sm"
          />
          <Button variant="gold" onClick={send} disabled={isLoading}>
            <Send className="w-4 h-4" />
          </Button>
        </div>
      </GlassPanel>

      <div className="text-center text-xs text-mystic-500">
        * AI解读内容由大语言模型生成，仅供娱乐与心理分析参考
      </div>
    </div>
  )
}
