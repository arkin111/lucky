import { useState, useRef } from 'react'
import { Camera, Upload, Brain } from 'lucide-react'
import GlassPanel from '../../components/ui/GlassPanel'
import Button from '../../components/ui/Button'

export default function FaceReading() {
  const [preview, setPreview] = useState<string | null>(null)
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [result, setResult] = useState(false)
  const fileRef = useRef<HTMLInputElement>(null)

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) { const url = URL.createObjectURL(file); setPreview(url); setResult(false) }
  }

  const analyze = () => { setIsAnalyzing(true); setTimeout(() => { setIsAnalyzing(false); setResult(true) }, 2500) }

  const faceData = [
    { area:'额头/天庭', label:'事业宫', score:82, desc:'饱满开阔，智慧通达。天庭饱满者早年运势佳，思维敏捷，学习能力强，在事业上有较好的起点和发展潜力。' },
    { area:'眉毛/兄弟宫', label:'交友宫', score:75, desc:'浓淡适中，人缘良好。眉形清秀者性格温和，善于社交，在团队中能获得他人的信任和支持。' },
    { area:'眼睛/监察宫', label:'心灵宫', score:88, desc:'清澈有神，洞察力强。目清者心地光明，判断力准确，在关键时刻能做出正确的决策。' },
    { area:'鼻子/财帛宫', label:'财富宫', score:79, desc:'挺拔端正，财运稳健。鼻梁挺直者自尊心强，理财有道，中年财运稳步上升。' },
    { area:'嘴唇/食禄宫', label:'福禄宫', score:83, desc:'棱角分明，口福不浅。唇形端正者善于表达，人际关系处理得当，晚年生活富足安康。' },
    { area:'下巴/地阁', label:'晚景宫', score:76, desc:'圆润有力，晚景安康。下巴饱满者意志坚定，做事有始有终，晚年运势稳定。' },
  ]

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 space-y-8">
      <div className="text-center">
        <h1 className="text-4xl font-bold gradient-text mb-2" style={{ fontFamily: 'Georgia, serif' }}>AI 面相分析</h1>
        <p className="text-mystic-400 text-sm">上传照片，AI智能分析面相特征与能量趋势</p>
      </div>

      <GlassPanel className="p-8">
        <div className="text-center">
          {preview ? (
            <div className="mb-6">
              <img src={preview} alt="Preview" className="w-48 h-48 mx-auto rounded-2xl object-cover border-2 border-mystic-400/20" />
            </div>
          ) : (
            <div className="w-48 h-48 mx-auto mb-6 rounded-2xl border-2 border-dashed border-mystic-400/30 flex items-center justify-center cursor-pointer hover:border-gold-400/40 transition-colors bg-mystic-800/20"
              onClick={() => fileRef.current?.click()}>
              <div className="text-center"><Camera className="w-10 h-10 text-mystic-400 mx-auto mb-2" /><span className="text-mystic-400 text-sm">点击上传照片</span></div>
            </div>
          )}
          <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={handleFile} />
          <div className="flex justify-center gap-3">
            <Button variant="outline" onClick={() => fileRef.current?.click()}><Upload className="w-4 h-4 inline mr-1" />{preview ? '重新选择' : '选择照片'}</Button>
            <Button variant="gold" onClick={analyze} disabled={!preview || isAnalyzing}>
              <Brain className={`w-4 h-4 inline mr-1 ${isAnalyzing ? 'animate-spin' : ''}`} />{isAnalyzing ? 'AI分析中...' : '开始分析'}
            </Button>
          </div>
        </div>
        <p className="text-xs text-mystic-500 text-center mt-4">* 照片仅用于本次分析，不会存储到服务器。请上传正面清晰照片。</p>
      </GlassPanel>

      {result && (<>
        {/* Face Grid */}
        <GlassPanel className="p-6" glow>
          <h3 className="text-white font-bold text-lg mb-6 text-center">面相六宫分析</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {faceData.map(item => {
              const color = item.score >= 85 ? 'text-green-400' : item.score >= 75 ? 'text-gold-400' : 'text-rose-400'
              const bg = item.score >= 85 ? 'bg-green-500/10' : item.score >= 75 ? 'bg-gold-500/10' : 'bg-rose-500/10'
              return (
                <div key={item.area} className={`p-4 rounded-xl ${bg} border border-mystic-500/10 text-center`}>
                  <div className="text-xs text-mystic-400 mb-1">{item.area} <span className="text-mystic-500">({item.label})</span></div>
                  <div className={`text-3xl font-bold ${color} mb-2`}>{item.score}</div>
                  <p className="text-mystic-300 text-xs leading-relaxed">{item.desc}</p>
                </div>
              )
            })}
          </div>
        </GlassPanel>

        {/* Overall Analysis */}
        <GlassPanel className="p-6">
          <h3 className="text-white font-bold text-lg mb-4 text-center">综合面相解读</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-3">
              <h4 className="text-gold-300 font-bold text-sm">三庭分析</h4>
              <div className="p-3 rounded-lg bg-mystic-800/30">
                <div className="text-white text-xs font-medium mb-1">上庭（额头）— 早年运</div>
                <p className="text-mystic-300 text-xs leading-relaxed">额头饱满开阔，说明天生智力条件优越，15-30岁之间学业和事业起步顺利。有较强的逻辑思维能力和创造力。</p>
              </div>
              <div className="p-3 rounded-lg bg-mystic-800/30">
                <div className="text-white text-xs font-medium mb-1">中庭（眉眼鼻）— 中年运</div>
                <p className="text-mystic-300 text-xs leading-relaxed">眉眼清秀、鼻子挺拔，30-50岁是人生黄金期。事业发展稳健，人际关系和谐，财运逐步提升。</p>
              </div>
              <div className="p-3 rounded-lg bg-mystic-800/30">
                <div className="text-white text-xs font-medium mb-1">下庭（嘴下巴）— 晚年运</div>
                <p className="text-mystic-300 text-xs leading-relaxed">嘴唇端正、下巴丰满，50岁后生活安稳。晚年有较好的福气和物质保障，子女缘也不错。</p>
              </div>
            </div>
            <div className="space-y-3">
              <h4 className="text-gold-300 font-bold text-sm">十二宫简析</h4>
              {[
                { gong:'命宫', pos:'眉心', desc:'印堂开阔，一生运势平稳有贵人' },
                { gong:'财帛', pos:'鼻', desc:'鼻准丰隆，财运稳定积累能力强' },
                { gong:'兄弟', pos:'眉', desc:'眉形清秀，兄弟姐妹关系融洽' },
                { gong:'夫妻', pos:'眼尾', desc:'鱼尾纹少，感情生活比较稳定' },
                { gong:'官禄', pos:'额', desc:'额头平整，事业有较好发展空间' },
                { gong:'福德', pos:'耳', desc:'耳垂有肉，晚年福气深厚' },
              ].map(g => (
                <div key={g.gong} className="flex items-center gap-3 p-2 rounded-lg bg-mystic-800/20 text-xs">
                  <span className="text-gold-400 font-medium w-10 shrink-0">{g.gong}</span>
                  <span className="text-mystic-500 w-8 shrink-0">{g.pos}</span>
                  <span className="text-mystic-300">{g.desc}</span>
                </div>
              ))}
            </div>
          </div>
        </GlassPanel>

        {/* Lucky Guide + Health */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <GlassPanel className="p-5">
            <h4 className="text-white font-bold mb-4 text-sm">幸运指南</h4>
            <div className="space-y-3 text-xs">
              <div className="flex justify-between p-3 rounded-lg bg-mystic-800/30"><span className="text-mystic-400">幸运色</span><span className="text-gold-300">蓝色 · 紫色</span></div>
              <div className="flex justify-between p-3 rounded-lg bg-mystic-800/30"><span className="text-mystic-400">幸运数字</span><span className="text-gold-300">6 · 8 · 9</span></div>
              <div className="flex justify-between p-3 rounded-lg bg-mystic-800/30"><span className="text-mystic-400">吉祥方位</span><span className="text-gold-300">东南方</span></div>
              <div className="flex justify-between p-3 rounded-lg bg-mystic-800/30"><span className="text-mystic-400">开运饰品</span><span className="text-gold-300">紫水晶 · 月光石</span></div>
            </div>
          </GlassPanel>
          <GlassPanel className="p-5">
            <h4 className="text-white font-bold mb-4 text-sm">健康提示</h4>
            <div className="space-y-2 text-xs text-mystic-300 leading-relaxed">
              <p>· 额头饱满但需注意用脑过度，适当休息眼睛</p>
              <p>· 鼻子对应的脾胃功能需要关注，规律饮食</p>
              <p>· 下巴对应肾脏和内分泌，保持良好作息</p>
              <p>· 整体面相气色良好，坚持运动维持状态</p>
              <p className="text-mystic-500 mt-3 italic">* 面相分析基于传统面相学原理，仅供文化参考</p>
            </div>
          </GlassPanel>
        </div>
      </>)}
    </div>
  )
}
