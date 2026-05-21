import { useState } from 'react'
import { User, Settings, CreditCard, Clock, LogOut, Crown, Gift, History, Star } from 'lucide-react'
import GlassPanel from '../../components/ui/GlassPanel'
import Button from '../../components/ui/Button'
import Input from '../../components/ui/Input'
import { useStore } from '../../store/useStore'

export default function Profile() {
  const { user, isLoggedIn, setUser } = useStore()
  const [isLogin, setIsLogin] = useState(true)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [name, setName] = useState('')

  const handleAuth = () => {
    setUser({ id: '1', name: name || '探索者', email: email || 'user@demo.com', isPremium: false })
  }

  if (!isLoggedIn) {
    return (
      <div className="max-w-md mx-auto px-4 py-16">
        <GlassPanel className="p-8" glow>
          <div className="text-center mb-8">
            <div className="w-16 h-16 rounded-full bg-mystic-500/20 flex items-center justify-center mx-auto mb-4">
              <User className="w-8 h-8 text-gold-400" />
            </div>
            <h1 className="text-2xl font-bold gradient-text mb-2" style={{ fontFamily: 'Georgia, serif' }}>
              {isLogin ? '欢迎回来' : '加入灵枢'}
            </h1>
            <p className="text-mystic-400 text-sm">
              {isLogin ? '登录你的账户' : '创建账户开始探索'}
            </p>
          </div>

          <div className="space-y-4">
            {!isLogin && (
              <Input label="昵称" value={name} onChange={setName} placeholder="你的昵称" />
            )}
            <Input label="邮箱" type="email" value={email} onChange={setEmail} placeholder="your@email.com" />
            <Input label="密码" type="password" value={password} onChange={setPassword} placeholder="••••••••" />

            <Button variant="gold" className="w-full" onClick={handleAuth}>
              {isLogin ? '登录' : '注册'}
            </Button>

            <div className="text-center">
              <button
                onClick={() => setIsLogin(!isLogin)}
                className="text-sm text-mystic-300 hover:text-gold-300 transition-colors"
              >
                {isLogin ? '没有账户？立即注册' : '已有账户？立即登录'}
              </button>
            </div>

            <div className="relative my-4">
              <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-mystic-600/30" /></div>
              <div className="relative flex justify-center"><span className="px-3 bg-mystic-800 text-xs text-mystic-400">演示模式</span></div>
            </div>
            <p className="text-xs text-mystic-500 text-center">点击登录按钮即可直接体验（无需真实账号）</p>
          </div>
        </GlassPanel>
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 space-y-8">
      {/* Header */}
      <GlassPanel className="p-6" glow>
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-full bg-gradient-to-br from-gold-400 to-rose-400 flex items-center justify-center text-2xl">
            {user?.name?.[0] || '探'}
          </div>
          <div className="flex-1">
            <h2 className="text-xl font-bold text-white">{user?.name}</h2>
            <p className="text-mystic-400 text-sm">{user?.email}</p>
            <div className="flex items-center gap-2 mt-1">
              {user?.isPremium ? (
                <span className="px-2 py-0.5 text-xs rounded-full bg-gold-500/20 text-gold-300 flex items-center gap-1">
                  <Crown className="w-3 h-3" /> 高级会员
                </span>
              ) : (
                <span className="px-2 py-0.5 text-xs rounded-full bg-green-500/15 text-green-300">
                  探索者
                </span>
              )}
            </div>
          </div>
        </div>
      </GlassPanel>

      {/* Menu */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {[
          { icon: History, label: '我的解读记录', desc: '查看历史解读报告' },
          { icon: Star, label: '我的收藏', desc: '收藏的塔罗牌与报告' },
          { icon: CreditCard, label: '我的订单', desc: '查看购买记录与发票' },
          { icon: Gift, label: '邀请好友', desc: '邀请好友获免费解读机会' },
          { icon: Settings, label: '账户设置', desc: '修改个人信息与偏好' },
          { icon: LogOut, label: '退出登录', desc: '安全退出当前账户', action: true },
        ].map(item => (
          <GlassPanel
            key={item.label}
            className="p-4 flex items-center gap-4 cursor-pointer hover:border-gold-400/30 transition-colors"
            onClick={() => {
              if (item.action) {
                const { logout } = useStore.getState()
                logout()
              }
            }}
          >
            <div className="w-10 h-10 rounded-lg bg-mystic-500/20 flex items-center justify-center">
              <item.icon className="w-5 h-5 text-gold-400" />
            </div>
            <div>
              <div className="text-white text-sm font-medium">{item.label}</div>
              <div className="text-mystic-400 text-xs">{item.desc}</div>
            </div>
          </GlassPanel>
        ))}
      </div>
    </div>
  )
}
