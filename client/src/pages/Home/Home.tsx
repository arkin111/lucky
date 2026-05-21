import { Link } from 'react-router-dom'
import { Sparkles, Star, Moon, Calendar, Heart, Bot, BookOpen, ShoppingBag, Compass, Dice5, Eye, Brain, Gem, ArrowRight, ChevronRight } from 'lucide-react'
import GlassPanel from '../../components/ui/GlassPanel'
import Button from '../../components/ui/Button'

const featuredServices = [
  { path: '/bazi', icon: Compass, label: '八字命理', en: 'Bazi Destiny',
    desc: '基于出生时间的四柱八字深度解析，探索你的五行能量、十神格局与人生大运。融合传统命理与现代数据可视化。',
    color: 'text-amber-400', bg: 'from-amber-500/15 to-amber-600/5', border: 'border-amber-400/20', ring: 'ring-amber-400/20' },
  { path: '/tarot', icon: Eye, label: '塔罗圣殿', en: 'Sacred Tarot',
    desc: '78张完整牌库，五种经典牌阵。3D翻转动画揭示宇宙讯息，涵盖爱情、事业、灵性与深层建议的四维解读。',
    color: 'text-rose-400', bg: 'from-rose-500/15 to-rose-600/5', border: 'border-rose-400/20', ring: 'ring-rose-400/20' },
  { path: '/astrology', icon: Sparkles, label: '星盘解析', en: 'Astrology Chart',
    desc: '绘制专属出生星盘，解读日月升三大星座、十二宫位、七大行星与相位，发现你的职业天赋与感情模式。',
    color: 'text-cosmic-400', bg: 'from-cosmic-500/15 to-cosmic-600/5', border: 'border-cosmic-400/20', ring: 'ring-cosmic-400/20' },
  { path: '/compatibility', icon: Heart, label: '缘分合盘', en: 'Synastry',
    desc: '情侣·团队·亲子三种合盘模式，多维度匹配指数分析。深入探索两个人之间的能量共振与发展潜力。',
    color: 'text-pink-400', bg: 'from-pink-500/15 to-pink-600/5', border: 'border-pink-400/20', ring: 'ring-pink-400/20' },
]

const allServices = [
  { path: '/daily', icon: Star, label: '每日运势', desc: '星座·生肖运势', color: 'text-amber-300', emoji: '✨' },
  { path: '/dream', icon: Moon, label: '周公解梦', desc: '梦境关键词解析', color: 'text-indigo-300', emoji: '🌙' },
  { path: '/divination', icon: Dice5, label: '灵签占卜', desc: '抽签·小六壬', color: 'text-yellow-300', emoji: '🏮' },
  { path: '/lucky-day', icon: Calendar, label: '黄道吉日', desc: '每日宜忌查询', color: 'text-teal-300', emoji: '📅' },
  { path: '/ziwei', icon: Star, label: '紫微斗数', desc: '十二宫·主星·四化', color: 'text-purple-300', emoji: '⭐' },
  { path: '/ai-chat', icon: Bot, label: 'AI智能占卜', desc: '对话式命理解读', color: 'text-sky-300', emoji: '🤖' },
  { path: '/face-reading', icon: Brain, label: 'AI面相分析', desc: '智能面相·手相', color: 'text-orange-300', emoji: '🧠' },
  { path: '/psych-test', icon: Gem, label: '心理测评', desc: 'MBTI·情绪状态', color: 'text-emerald-300', emoji: '💎' },
  { path: '/courses', icon: BookOpen, label: '精品课程', desc: '命理文化科普', color: 'text-cyan-300', emoji: '📚' },
  { path: '/shop', icon: ShoppingBag, label: '能量好物', desc: '水晶·饰品·摆件', color: 'text-rose-300', emoji: '🛍️' },
]

export default function Home() {
  return (
    <div className="max-w-6xl mx-auto px-4">
      {/* ===== HERO ===== */}
      <section className="text-center py-16 md:py-24 relative">
        {/* Glow orbs behind hero */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-gold-400/5 blur-[100px] pointer-events-none" />
        <div className="absolute top-1/3 left-1/4 w-[300px] h-[300px] rounded-full bg-purple-500/4 blur-[80px] pointer-events-none" />

        <div className="relative">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-light text-xs text-mystic-300 mb-8">
            <Sparkles className="w-3.5 h-3.5 text-gold-400" />
            宇宙能量数据模型
            <Sparkles className="w-3.5 h-3.5 text-gold-400" />
          </div>

          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6 tracking-tight" style={{ fontFamily: 'Georgia, serif' }}>
            <span className="gradient-text">灵枢</span>
          </h1>

          <p className="text-lg md:text-2xl text-mystic-200 mb-3 font-medium tracking-wide">
            人生战略推演系统
          </p>

          <p className="text-sm md:text-base text-mystic-400 max-w-lg mx-auto mb-10 leading-relaxed">
            以东方命理为经，西方占星为纬<br className="hidden sm:block" />
            在古老智慧与数据科学的交汇处，遇见未知的自己
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/bazi">
              <Button variant="gold" size="lg" className="px-10">
                <Compass className="w-5 h-5 inline mr-2" />
                探索命理
              </Button>
            </Link>
            <Link to="/daily">
              <Button variant="ghost" size="lg" className="group">
                随意看看
                <ArrowRight className="w-4 h-4 inline ml-1.5 transition-transform group-hover:translate-x-1" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* ===== FEATURED SERVICES ===== */}
      <section className="py-8 space-y-6">
        <div className="text-center mb-4">
          <div className="inline-flex items-center gap-3">
            <div className="h-px w-8 bg-gradient-to-r from-transparent to-gold-400/50" />
            <span className="text-xs text-gold-400 tracking-[0.2em] uppercase">核心服务</span>
            <div className="h-px w-8 bg-gradient-to-l from-transparent to-gold-400/50" />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {featuredServices.map(s => (
            <Link key={s.path} to={s.path} className="group">
              <div className={`relative h-full rounded-2xl bg-gradient-to-br ${s.bg} border ${s.border} p-6 md:p-8 backdrop-blur-sm
                transition-all duration-500 hover:scale-[1.02] hover:shadow-2xl hover:shadow-gold-500/5 ${s.ring} hover:ring-1`}>
                {/* Subtle glow on hover */}
                <div className="absolute top-0 right-0 w-32 h-32 rounded-full bg-white/2 blur-3xl pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

                <div className="relative">
                  <div className="flex items-start justify-between mb-5">
                    <div className={`w-14 h-14 rounded-2xl bg-mystic-800/60 flex items-center justify-center ${s.color}`}>
                      <s.icon className="w-7 h-7" />
                    </div>
                    <ChevronRight className={`w-5 h-5 ${s.color} opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all duration-300`} />
                  </div>

                  <div className="flex items-baseline gap-3 mb-3">
                    <h3 className="text-xl md:text-2xl font-bold text-white">{s.label}</h3>
                    <span className="text-xs text-mystic-500 font-mono tracking-wider">{s.en}</span>
                  </div>

                  <p className="text-mystic-300 text-sm leading-relaxed">{s.desc}</p>

                  <div className="mt-5 flex items-center gap-2 text-xs">
                    <span className={`${s.color}`}>进入探索</span>
                    <ArrowRight className={`w-3 h-3 ${s.color} opacity-0 group-hover:opacity-100 transition-opacity`} />
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ===== ALL SERVICES GRID ===== */}
      <section className="py-8 space-y-6">
        <div className="text-center mb-4">
          <div className="inline-flex items-center gap-3">
            <div className="h-px w-8 bg-gradient-to-r from-transparent to-mystic-400/30" />
            <span className="text-xs text-mystic-400 tracking-[0.2em] uppercase">全部服务</span>
            <div className="h-px w-8 bg-gradient-to-l from-transparent to-mystic-400/30" />
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
          {allServices.map(s => (
            <Link key={s.path} to={s.path}>
              <GlassPanel className="p-4 md:p-5 text-center hover:scale-105 transition-all duration-300 cursor-pointer h-full group hover:border-gold-400/20">
                <div className="text-2xl mb-3 group-hover:scale-110 transition-transform duration-300">{s.emoji}</div>
                <h3 className="text-sm font-bold text-white mb-1 group-hover:text-gold-300 transition-colors">{s.label}</h3>
                <p className="text-xs text-mystic-500">{s.desc}</p>
              </GlassPanel>
            </Link>
          ))}
        </div>
      </section>

      {/* ===== STATS ===== */}
      <section className="py-12 md:py-16">
        <GlassPanel className="p-8 md:p-12 text-center">
          <div className="grid grid-cols-3 gap-8 max-w-xl mx-auto">
            {[
              { num: '128K+', label: '探索者', icon: '🌍' },
              { num: '2.4M+', label: '解读次数', icon: '🔮' },
              { num: '98.5%', label: '满意率', icon: '⭐' },
            ].map(s => (
              <div key={s.label}>
                <div className="text-2xl mb-2">{s.icon}</div>
                <div className="text-2xl md:text-3xl font-bold gradient-text mb-1" style={{ fontFamily: 'Georgia, serif' }}>
                  {s.num}
                </div>
                <div className="text-xs text-mystic-500">{s.label}</div>
              </div>
            ))}
          </div>
        </GlassPanel>
      </section>
    </div>
  )
}
