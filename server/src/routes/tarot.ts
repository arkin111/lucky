import { Router } from 'express'

const router = Router()

const majorArcana = [
  { id: 0, name: '愚者', en: 'The Fool', meaning: '新的开始、冒险、天真' },
  { id: 1, name: '魔术师', en: 'The Magician', meaning: '创造力、技能、意志力' },
  { id: 2, name: '女祭司', en: 'The High Priestess', meaning: '直觉、神秘、潜意识' },
  { id: 3, name: '女皇', en: 'The Empress', meaning: '丰饶、母性、美丽' },
  { id: 4, name: '皇帝', en: 'The Emperor', meaning: '权威、稳定、领导力' },
  { id: 5, name: '教皇', en: 'The Hierophant', meaning: '传统、信仰、教育' },
  { id: 6, name: '恋人', en: 'The Lovers', meaning: '爱情、和谐、选择' },
  { id: 7, name: '战车', en: 'The Chariot', meaning: '胜利、意志、前进' },
  { id: 8, name: '力量', en: 'Strength', meaning: '勇气、耐心、内在力量' },
  { id: 9, name: '隐士', en: 'The Hermit', meaning: '内省、智慧、孤独' },
  { id: 10, name: '命运之轮', en: 'Wheel of Fortune', meaning: '转机、命运、循环' },
  { id: 11, name: '正义', en: 'Justice', meaning: '公正、真相、因果' },
  { id: 12, name: '倒吊人', en: 'The Hanged Man', meaning: '牺牲、换个角度、等待' },
  { id: 13, name: '死神', en: 'Death', meaning: '结束、转变、新生' },
  { id: 14, name: '节制', en: 'Temperance', meaning: '平衡、调和、耐心' },
  { id: 15, name: '恶魔', en: 'The Devil', meaning: '欲望、束缚、物质' },
  { id: 16, name: '高塔', en: 'The Tower', meaning: '突变、崩溃、启示' },
  { id: 17, name: '星星', en: 'The Star', meaning: '希望、灵感、治愈' },
  { id: 18, name: '月亮', en: 'The Moon', meaning: '幻象、恐惧、潜意识' },
  { id: 19, name: '太阳', en: 'The Sun', meaning: '快乐、成功、活力' },
  { id: 20, name: '审判', en: 'Judgement', meaning: '重生、觉醒、召唤' },
  { id: 21, name: '世界', en: 'The World', meaning: '完成、圆满、成就' },
]

// GET /api/tarot/single
router.get('/single', (_req, res) => {
  const idx = Math.floor(Math.random() * majorArcana.length)
  const isReversed = Math.random() > 0.5
  const card = majorArcana[idx]

  res.json({
    card: { ...card, reversed: isReversed ? '鲁莽、轻率' : undefined },
    isReversed,
    interpretation: isReversed
      ? `逆位 ${card.name}：${card.meaning.split('、')[1] || card.meaning}`
      : `正位 ${card.name}：${card.meaning.split('、')[0]}`,
  })
})

// POST /api/tarot/spread
router.post('/spread', (req, res) => {
  const { spreadType } = req.body
  const count = { three: 3, celtic: 10, relationship: 5, year: 12 }[spreadType as string] || 3

  const cards = []
  for (let i = 0; i < count; i++) {
    const idx = Math.floor(Math.random() * majorArcana.length)
    cards.push({
      position: i + 1,
      ...majorArcana[idx],
      isReversed: Math.random() > 0.5,
    })
  }

  res.json({ spreadType, cards, createdAt: new Date().toISOString() })
})

export default router
