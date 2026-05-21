import { useState } from 'react'
import { Search, BookOpen } from 'lucide-react'
import GlassPanel from '../../components/ui/GlassPanel'
import Button from '../../components/ui/Button'
import Input from '../../components/ui/Input'
import { dreamKeywords } from '../../data/constants'

export default function Dream() {
  const [keyword, setKeyword] = useState('')
  const [result, setResult] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)

  const interpret = () => {
    if (!keyword.trim()) return
    setIsLoading(true)
    setTimeout(() => {
      const match = Object.entries(dreamKeywords).find(([k]) =>
        keyword.includes(k)
      )
      setResult(
        match
          ? match[1]
          : `关于"${keyword}"的梦境，没有直接匹配的传统解梦词条。从心理分析角度看，这类梦境可能反映了你近期潜意识中的某些情绪波动。建议结合你当前的生活状态进行自我反思。`
      )
      setIsLoading(false)
    }, 1500)
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 space-y-8">
      <div className="text-center">
        <h1 className="text-3xl font-bold gradient-text mb-2" style={{ fontFamily: 'Georgia, serif' }}>周公解梦</h1>
        <p className="text-mystic-400 text-sm">输入梦境关键词，探索潜意识的信息</p>
      </div>

      {/* Search */}
      <GlassPanel className="p-6">
        <div className="flex flex-col sm:flex-row gap-3">
          <Input
            placeholder="输入梦境关键词，如：水、飞、蛇、考试..."
            value={keyword}
            onChange={setKeyword}
            className="flex-1"
          />
          <Button variant="gold" onClick={interpret} disabled={isLoading}>
            <Search className="w-4 h-4 inline mr-1" />
            {isLoading ? '解析中...' : '解梦'}
          </Button>
        </div>
      </GlassPanel>

      {/* Result */}
      {result && (
        <GlassPanel className="p-6" glow>
          <div className="flex items-start gap-3">
            <BookOpen className="w-5 h-5 text-gold-400 mt-1 shrink-0" />
            <div>
              <h3 className="text-white font-bold mb-2">梦境解析</h3>
              <p className="text-mystic-200 text-sm leading-relaxed">{result}</p>
              <p className="text-xs text-mystic-500 mt-4 italic">
                * 梦境解析仅供娱乐与心理分析参考，每个人的梦境含义可能因个人经历而异。
              </p>
            </div>
          </div>
        </GlassPanel>
      )}

      {/* Keywords Grid */}
      <section>
        <h3 className="text-lg font-bold text-white mb-4">常见梦境关键词</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {Object.entries(dreamKeywords).map(([key, desc]) => (
            <GlassPanel
              key={key}
              className="p-4 cursor-pointer hover:border-gold-400/30 transition-colors"
              onClick={() => {
                setKeyword(key)
                const match = Object.entries(dreamKeywords).find(([k]) => key === k)
                if (match) setResult(match[1])
              }}
            >
              <div className="text-lg font-bold text-gold-300 mb-1">{key}</div>
              <p className="text-xs text-mystic-400 line-clamp-2">{desc}</p>
            </GlassPanel>
          ))}
        </div>
      </section>
    </div>
  )
}
