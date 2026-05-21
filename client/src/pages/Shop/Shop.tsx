import { useState } from 'react'
import { ShoppingBag, Gem, Star } from 'lucide-react'
import GlassPanel from '../../components/ui/GlassPanel'
import Button from '../../components/ui/Button'

const products = [
  { name: '紫水晶灵摆', category: '水晶', price: '¥129', rating: 4.8, sales: 2341, image: '🔮', desc: '天然紫水晶，能量纯净' },
  { name: '黑曜石手链', category: '饰品', price: '¥89', rating: 4.9, sales: 5678, image: '📿', desc: '墨西哥黑曜石，辟邪护身' },
  { name: '五行开运摆件', category: '摆件', price: '¥259', rating: 4.7, sales: 1234, image: '🏺', desc: '五行调和，提升能量' },
  { name: '月光石吊坠', category: '饰品', price: '¥159', rating: 4.8, sales: 3456, image: '💎', desc: '增强直觉，平衡情绪' },
  { name: '绿松石能量串', category: '饰品', price: '¥199', rating: 4.6, sales: 1890, image: '🧿', desc: '招财纳福，守护平安' },
  { name: '檀香冥想套装', category: '生活', price: '¥69', rating: 4.9, sales: 8901, image: '🕯️', desc: '印度老山檀，安神静心' },
  { name: '占星塔罗牌', category: '工具', price: '¥149', rating: 4.8, sales: 4321, image: '🃏', desc: '经典韦特塔罗，78张全' },
  { name: '黄水晶聚宝盆', category: '摆件', price: '¥399', rating: 4.9, sales: 987, image: '✨', desc: '天然黄水晶，招财利器' },
]

const categories = ['全部', '水晶', '饰品', '摆件', '工具', '生活']

export default function Shop() {
  const [activeCat, setActiveCat] = useState('全部')

  const filtered = activeCat === '全部' ? products : products.filter(p => p.category === activeCat)

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 space-y-8">
      <div className="text-center">
        <h1 className="text-3xl font-bold gradient-text mb-2" style={{ fontFamily: 'Georgia, serif' }}>能量好物</h1>
        <p className="text-mystic-400 text-sm">精选天然水晶 · 能量饰品 · 开运摆件</p>
      </div>

      {/* Categories */}
      <div className="flex justify-center gap-2 flex-wrap">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setActiveCat(cat)}
            className={`px-4 py-2 rounded-full text-sm transition-all ${
              activeCat === cat ? 'bg-gold-500/20 text-gold-300 border border-gold-400/30' : 'text-mystic-300'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Products Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {filtered.map(product => (
          <GlassPanel key={product.name} className="p-4 hover:scale-105 transition-transform">
            <div className="text-5xl text-center mb-3">{product.image}</div>
            <h3 className="text-white text-sm font-bold mb-1">{product.name}</h3>
            <p className="text-mystic-400 text-xs mb-3">{product.desc}</p>
            <div className="flex items-center justify-between mb-3">
              <span className="text-gold-300 font-bold">{product.price}</span>
              <span className="text-xs text-mystic-400 flex items-center gap-1">
                <Star className="w-3 h-3 text-gold-400" /> {product.rating}
              </span>
            </div>
            <Button variant="outline" size="sm" className="w-full text-xs">
              <ShoppingBag className="w-3 h-3 inline mr-1" />
              加入购物车
            </Button>
          </GlassPanel>
        ))}
      </div>

      <div className="text-center text-xs text-mystic-500">
        * 本商城暂为展示页面，实际购买功能即将上线
      </div>
    </div>
  )
}
