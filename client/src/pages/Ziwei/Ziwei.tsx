import { useState } from 'react'
import { Compass, Sparkles } from 'lucide-react'
import GlassPanel from '../../components/ui/GlassPanel'
import Button from '../../components/ui/Button'
import Input from '../../components/ui/Input'
import Select from '../../components/ui/Select'

const palaces = ['命宫','兄弟','夫妻','子女','财帛','疾厄','迁移','交友','官禄','田宅','福德','父母']
const mainStars = [
  { name:'紫微', element:'土', desc:'帝王之星，主贵气与领导力。命宫有紫微者天生具有威严和管理才能，一生贵人运强。' },
  { name:'天机', element:'木', desc:'智慧之星，主谋略与变动。思维敏捷，善于策划，适合从事需要脑力的工作。' },
  { name:'太阳', element:'火', desc:'光明之星，主热情与博爱。开朗大方，乐于助人，在人群中自带光芒。' },
  { name:'武曲', element:'金', desc:'财富之星，主刚毅与执行力。果断勇敢，理财能力强，适合金融和军警领域。' },
  { name:'天同', element:'水', desc:'温和之星，主和谐与享乐。性格温顺，与世无争，注重生活品质。' },
  { name:'廉贞', element:'火', desc:'复杂之星，主执着与才华。聪明且有个性，具有独特的艺术审美和创意能力。' },
]
const transformations = ['化禄','化权','化科','化忌']
const transformDesc: Record<string, string> = {
  '化禄':'财运亨通，资源丰富，所求易得。当前大限中财富机会增多，适合投资理财。',
  '化权':'权力在握，掌控力增强。事业上有晋升机会，适合争取领导岗位。',
  '化科':'名声显扬，学业有成。适合考试、考证、发表作品，个人品牌提升。',
  '化忌':'收敛内省，避免冲动。此方位需谨慎行事，但也是深度成长的契机。',
}

export default function Ziwei() {
  const [year, setYear] = useState('1995')
  const [month, setMonth] = useState('6')
  const [day, setDay] = useState('15')
  const [hour, setHour] = useState('12')
  const [gender, setGender] = useState('male')
  const [result, setResult] = useState(false)

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 space-y-8">
      <div className="text-center">
        <h1 className="text-4xl font-bold gradient-text mb-2" style={{ fontFamily: 'Georgia, serif' }}>紫微斗数</h1>
        <p className="text-mystic-400 text-sm">十二宫安星 · 十四主星 · 四化飞星 · 三方四正</p>
      </div>

      <GlassPanel className="p-6">
        <h3 className="text-white font-bold mb-4 flex items-center gap-2"><Compass className="w-5 h-5 text-gold-400" />输入出生信息</h3>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          <Input label="出生年份" type="number" value={year} onChange={setYear} placeholder="1995" />
          <Input label="出生月份" type="number" value={month} onChange={setMonth} placeholder="6" />
          <Input label="出生日期" type="number" value={day} onChange={setDay} placeholder="15" />
          <Input label="出生时辰(时)" type="number" value={hour} onChange={setHour} placeholder="12" />
          <Select label="性别" value={gender} onChange={setGender} options={[{ value:'male', label:'男' },{ value:'female', label:'女' }]} />
        </div>
        <Button variant="gold" className="mt-6 w-full" size="lg" onClick={() => setResult(true)}>
          <Compass className="w-5 h-5 inline mr-2" />开始排盘
        </Button>
      </GlassPanel>

      {result && (<>
        {/* 12 Palaces */}
        <GlassPanel className="p-6" glow>
          <h3 className="text-white font-bold text-lg mb-6 text-center">十二宫全盘</h3>
          <div className="grid grid-cols-4 gap-2 md:gap-3">
            {palaces.map((p, i) => {
              const starIdx = (i + Number(day)) % mainStars.length
              const transformIdx = (i + Number(year)) % 4
              return (
                <div key={p} className={`p-3 rounded-xl text-center transition-all ${
                  p === '命宫' ? 'bg-gold-500/15 border-2 border-gold-400/40' : 'bg-mystic-800/40 border border-mystic-500/10'
                }`}>
                  <div className="text-[10px] text-mystic-400 mb-1">{p}</div>
                  <div className="text-sm font-bold text-gold-300">{mainStars[starIdx].name}</div>
                  <div className="text-[9px] mt-1">
                    <span className="px-1.5 py-0.5 rounded-full bg-mystic-500/20 text-mystic-300">{transformations[transformIdx]}</span>
                  </div>
                </div>
              )
            })}
          </div>
        </GlassPanel>

        {/* Main Stars Analysis */}
        <GlassPanel className="p-6">
          <h3 className="text-white font-bold text-lg mb-6 text-center flex items-center justify-center gap-2">
            <Sparkles className="w-5 h-5 text-gold-400" />十四主星详解
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {mainStars.map(star => (
              <div key={star.name} className="p-4 rounded-xl bg-mystic-800/40 border border-mystic-500/10">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-sm font-bold text-white">{star.name}</span>
                  <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-mystic-500/20 text-mystic-300">{star.element}</span>
                </div>
                <p className="text-mystic-300 text-xs leading-relaxed">{star.desc}</p>
              </div>
            ))}
          </div>
        </GlassPanel>

        {/* Four Transformations */}
        <GlassPanel className="p-6">
          <h3 className="text-white font-bold text-lg mb-6 text-center">四化飞星</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {transformations.map(t => (
              <div key={t} className="p-4 rounded-xl bg-mystic-800/40 border border-mystic-500/10">
                <div className="text-lg font-bold text-gold-300 mb-2">{t}</div>
                <p className="text-mystic-300 text-xs leading-relaxed">{transformDesc[t]}</p>
              </div>
            ))}
          </div>
        </GlassPanel>

        {/* Life Area Reading */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            { label:'命宫解读', content:'命宫主星为紫微，天生气质不凡。你拥有与生俱来的领导魅力和贵人运。一生中不乏重要人物提携，适合在体制内或大型组织中发展，能够逐步攀升至核心位置。' },
            { label:'财帛宫', content:'财帛宫主星武曲，是正财格局。通过稳定的职业收入和长期投资积累财富。适合房地产、金融、制造业等实体行业。偏财运一般，不宜投机。' },
            { label:'夫妻宫', content:'夫妻宫主星天同，婚姻以和谐为主基调。你追求精神层面的契合，不喜争吵。命带桃花星，异性缘佳，但需注意选择合适的伴侣而非追求短暂激情。' },
          ].map(item => (
            <GlassPanel key={item.label} className="p-5">
              <h4 className="text-white font-bold mb-3 text-sm">{item.label}</h4>
              <p className="text-mystic-300 text-xs leading-relaxed">{item.content}</p>
            </GlassPanel>
          ))}
        </div>

        {/* Special Patterns */}
        <GlassPanel className="p-6">
          <h3 className="text-white font-bold text-lg mb-6 text-center">特殊格局</h3>
          <div className="space-y-3">
            {[
              { name:'紫府同宫格', desc:'紫微与天府同宫或对照，主大贵之格。命主天生具有非凡的组织和管理能力，适合担任企业高管或政府要职。一生福泽深厚。' },
              { name:'日月并明格', desc:'太阳与太阴分别在旺地，主名声显达。命主才德兼备，在文化和教育领域有突出成就。适合学术研究、文化艺术工作。' },
              { name:'机月同梁格', desc:'天机、太阴、天同、天梁汇聚，主聪明才智。命主心思缜密，善于分析和策划，适合咨询、法律、金融等专业性强的领域。' },
            ].map(p => (
              <div key={p.name} className="p-4 rounded-xl bg-mystic-800/30 border border-mystic-500/10">
                <div className="text-gold-300 font-bold text-sm mb-1">{p.name}</div>
                <p className="text-mystic-300 text-xs leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        </GlassPanel>
      </>)}
    </div>
  )
}
