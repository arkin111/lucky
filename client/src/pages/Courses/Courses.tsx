import { BookOpen, Star, Clock, Users, Lock } from 'lucide-react'
import GlassPanel from '../../components/ui/GlassPanel'
import Button from '../../components/ui/Button'

const courses = [
  { title: '八字入门：读懂你的生命密码', instructor: '明道居士', duration: '12课时', students: 3842, rating: 4.9, price: '¥199', image: '☯' },
  { title: '塔罗牌完全指南', instructor: 'Luna老师', duration: '24课时', students: 5621, rating: 4.8, price: '¥299', image: '🃏' },
  { title: '紫微斗数从零到精通', instructor: '紫微山人', duration: '36课时', students: 2156, rating: 4.9, price: '¥399', image: '⭐' },
  { title: '西方占星学基础', instructor: 'Stella', duration: '18课时', students: 4230, rating: 4.7, price: '¥249', image: '🌟' },
  { title: '梅花易数与生活应用', instructor: '易学张老师', duration: '15课时', students: 1876, rating: 4.8, price: '¥179', image: '🌸' },
  { title: '冥想与能量疗愈', instructor: '静心老师', duration: '30课时', students: 7892, rating: 4.9, price: '¥159', image: '🧘' },
]

export default function Courses() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-8 space-y-8">
      <div className="text-center">
        <h1 className="text-3xl font-bold gradient-text mb-2" style={{ fontFamily: 'Georgia, serif' }}>精品课程</h1>
        <p className="text-mystic-400 text-sm">系统学习东西方命理文化，开启智慧之旅</p>
      </div>

      {/* Free Banner */}
      <GlassPanel className="p-6" glow>
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold text-green-300 mb-1">全部课程免费开放</h2>
            <p className="text-mystic-300 text-sm">所有课程内容均可免费学习 · 随时随地进行系统化命理文化探索</p>
          </div>
          <Button variant="gold" size="lg">开始学习</Button>
        </div>
      </GlassPanel>

      {/* Course Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {courses.map(course => (
          <GlassPanel key={course.title} className="p-6 hover:scale-105 transition-transform">
            <div className="text-5xl text-center mb-4">{course.image}</div>
            <h3 className="text-white font-bold mb-2 text-sm">{course.title}</h3>
            <div className="flex items-center gap-4 text-xs text-mystic-400 mb-4">
              <span className="flex items-center gap-1"><Users className="w-3 h-3" /> {course.students}</span>
              <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {course.duration}</span>
              <span className="flex items-center gap-1"><Star className="w-3 h-3 text-gold-400" /> {course.rating}</span>
            </div>
            <div className="flex items-center justify-between">
              <div>
                <span className="text-green-400 font-bold text-lg">免费</span>
              </div>
              <Button variant="outline" size="sm">开始学习</Button>
            </div>
          </GlassPanel>
        ))}
      </div>

      {/* Culture Section */}
      <GlassPanel className="p-8">
        <h3 className="text-xl font-bold text-white mb-6 text-center" style={{ fontFamily: 'Georgia, serif' }}>
          传统文化科普
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { title: '紫微斗数起源', desc: '紫微斗数起源于唐代，由著名天文学家僧一行所创，后经宋代陈抟老祖完善，是融合中国古代天文学、历法与人文学的综合体系。' },
            { title: '塔罗牌的历史', desc: '塔罗牌起源于15世纪的意大利，最初是一种纸牌游戏。18世纪后，神秘学者将其与卡巴拉、占星术等结合，成为占卜工具。' },
            { title: '八字命理的基础', desc: '八字学源于《易经》阴阳五行学说，以出生年、月、日、时四柱天干地支来推断人生趋势，是中国传统命理学的核心。' },
          ].map(article => (
            <div key={article.title} className="p-4 rounded-lg bg-mystic-800/40">
              <h4 className="text-gold-300 font-bold mb-2">{article.title}</h4>
              <p className="text-mystic-300 text-sm leading-relaxed">{article.desc}</p>
            </div>
          ))}
        </div>
      </GlassPanel>
    </div>
  )
}
