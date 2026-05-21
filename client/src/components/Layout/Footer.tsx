export default function Footer() {
  return (
    <footer className="border-t border-mystic-600/30 bg-mystic-900/80 backdrop-blur">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div>
            <h4 className="text-gold-400 font-bold mb-3" style={{ fontFamily: 'Georgia, serif' }}>灵枢</h4>
            <p className="text-mystic-300 text-sm leading-relaxed">
              融合东西方智慧的人生战略推演系统。基于传统文化与现代数据科学，为您提供全方位的自我探索工具。
            </p>
          </div>
          <div>
            <h4 className="text-white font-medium mb-3">探索服务</h4>
            <ul className="space-y-2 text-sm text-mystic-300">
              <li>每日星座运势</li>
              <li>八字命理解析</li>
              <li>塔罗牌占卜</li>
              <li>紫微斗数排盘</li>
              <li>AI智能解读</li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-medium mb-3">关于我们</h4>
            <ul className="space-y-2 text-sm text-mystic-300">
              <li>品牌故事</li>
              <li>命理师入驻</li>
              <li>用户协议</li>
              <li>隐私政策</li>
              <li>联系我们</li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-medium mb-3">联系我们</h4>
            <ul className="space-y-2 text-sm text-mystic-300">
              <li>📧 hello@lingshu.app</li>
              <li>💬 在线客服</li>
              <li>📱 公众号：灵枢宇宙</li>
            </ul>
          </div>
        </div>
        <div className="mt-8 pt-6 border-t border-mystic-600/20 text-center text-xs text-mystic-400">
          <p>灵枢 © 2024 — 本平台所有内容仅供文化娱乐与心理分析参考，请勿过度依赖。</p>
          <p className="mt-1">我们不提供"算命""预测吉凶"等服务，所有解读均为基于算法的性格分析与趋势推演。</p>
        </div>
      </div>
    </footer>
  )
}
