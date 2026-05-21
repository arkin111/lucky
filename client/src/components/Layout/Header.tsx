import { Link, useLocation } from 'react-router-dom'
import { Menu, X, Sparkles } from 'lucide-react'

const navItems = [
  { path: '/daily', label: '每日运势', icon: '✨' },
  { path: '/tarot', label: '塔罗圣殿', icon: '🃏' },
  { path: '/bazi', label: '八字命理', icon: '☯' },
  { path: '/astrology', label: '星盘解析', icon: '🌟' },
  { path: '/compatibility', label: '缘分合盘', icon: '💕' },
  { path: '/dream', label: '解梦', icon: '🌙' },
  { path: '/divination', label: '灵签', icon: '🏮' },
  { path: '/lucky-day', label: '黄道吉日', icon: '📅' },
  { path: '/ai-chat', label: 'AI占卜', icon: '🤖' },
]

interface HeaderProps {
  mobileMenuOpen: boolean
  setMobileMenuOpen: (v: boolean) => void
}

export default function Header({ mobileMenuOpen, setMobileMenuOpen }: HeaderProps) {
  const location = useLocation()

  return (
    <header className="sticky top-0 z-50 glass border-t-0 border-x-0 rounded-none">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 text-xl font-bold">
          <Sparkles className="w-6 h-6 text-gold-400" />
          <span className="gradient-text" style={{ fontFamily: 'Georgia, serif' }}>灵枢</span>
          <span className="text-xs text-mystic-300 hidden sm:inline">人生战略推演系统</span>
        </Link>

        <nav className="hidden lg:flex items-center gap-1">
          {navItems.map(item => (
            <Link
              key={item.path}
              to={item.path}
              className={`px-3 py-2 rounded-lg text-sm transition-all ${
                location.pathname === item.path
                  ? 'bg-mystic-500/30 text-gold-300'
                  : 'text-mystic-200 hover:text-gold-300 hover:bg-mystic-500/15'
              }`}
            >
              <span className="mr-1">{item.icon}</span>
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link to="/profile" className="text-sm text-mystic-200 hover:text-gold-300 transition-colors">
            登录
          </Link>
          <Link
            to="/profile"
            className="hidden sm:inline px-4 py-2 text-sm rounded-full bg-gradient-to-r from-gold-500 to-gold-400 text-mystic-900 font-medium hover:opacity-90 transition-opacity"
          >
            探索自我
          </Link>
          <button
            className="lg:hidden p-2 text-mystic-200"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="lg:hidden glass rounded-none border-x-0 p-4">
          <nav className="flex flex-col gap-1">
            {navItems.map(item => (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setMobileMenuOpen(false)}
                className={`px-4 py-3 rounded-lg text-sm ${
                  location.pathname === item.path
                    ? 'bg-mystic-500/30 text-gold-300'
                    : 'text-mystic-200 hover:bg-mystic-500/15'
                }`}
              >
                <span className="mr-2">{item.icon}</span>
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  )
}
