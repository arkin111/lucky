import { zodiacDetails } from '../data/constants'
import {
  heavenlyStems, earthlyBranches, stemElement, branchElement, stemYinYang,
  nayin, tenGods, shenshaList, dayMasterProfiles,
} from '../data/baziData'

export function calculateBaziEnhanced(birthYear: number, birthMonth: number, birthDay: number, birthHour: number, gender: 'male' | 'female') {
  const yearStemIdx = (birthYear - 4) % 10
  const yearBranchIdx = (birthYear - 4) % 12
  const monthStemIdx = (yearStemIdx * 2 + birthMonth) % 10
  const monthBranchIdx = (birthMonth + 1) % 12
  const dayStemIdx = (birthYear + birthMonth + birthDay) % 10
  const dayBranchIdx = (birthYear + birthMonth + birthDay) % 12
  const hourBranchIdx = Math.floor(birthHour / 2) % 12
  const hourStemIdx = (dayStemIdx * 2 + hourBranchIdx) % 10

  const yearGan = heavenlyStems[yearStemIdx]
  const yearZhi = earthlyBranches[yearBranchIdx]
  const monthGan = heavenlyStems[monthStemIdx]
  const monthZhi = earthlyBranches[monthBranchIdx]
  const dayGan = heavenlyStems[dayStemIdx]
  const dayZhi = earthlyBranches[dayBranchIdx]
  const hourGan = heavenlyStems[hourStemIdx]
  const hourZhi = earthlyBranches[hourBranchIdx]

  const yearPillar = yearGan + yearZhi
  const monthPillar = monthGan + monthZhi
  const dayPillar = dayGan + dayZhi
  const hourPillar = hourGan + hourZhi

  const dayElement = stemElement[dayGan]
  const dayProfile = dayMasterProfiles[dayGan]

  // Ten Gods
  const yearTenGod = tenGods[((yearStemIdx - dayStemIdx + 10) * 5 + 5) % 10]
  const monthTenGod = tenGods[((monthStemIdx - dayStemIdx + 10) * 5 + 5) % 10]
  const hourTenGod = tenGods[((hourStemIdx - dayStemIdx + 10) * 5 + 5) % 10]

  // Nayin
  const yearNayin = nayin[yearPillar] || ''
  const monthNayin = nayin[monthPillar] || ''
  const dayNayin = nayin[dayPillar] || ''
  const hourNayin = nayin[hourPillar] || ''

  // Element distribution
  const allStems = [yearGan, monthGan, dayGan, hourGan]
  const allBranches = [yearZhi, monthZhi, dayZhi, hourZhi]
  const elements = allStems.map(s => stemElement[s])
  const branchElements = allBranches.map(b => branchElement[b])
  const allElements = [...elements, ...branchElements]
  const elementCount: Record<string, number> = {}
  for (const e of allElements) {
    elementCount[e] = (elementCount[e] || 0) + 1
  }
  const elementPercent: Record<string, number> = {}
  for (const e of ['金','木','水','火','土']) {
    elementPercent[e] = Math.round(((elementCount[e] || 0) / 8) * 100)
  }

  // Shensha
  const foundShensha: { name: string; pillar: string; meaning: string }[] = []
  const branchIndices = [yearBranchIdx, monthBranchIdx, dayBranchIdx, hourBranchIdx]
  const pillarNames = ['年柱','月柱','日柱','时柱']
  for (const ss of shenshaList) {
    for (let i = 0; i < 4; i++) {
      if (ss.check(branchIndices[i], dayBranchIdx, yearBranchIdx)) {
        foundShensha.push({ name: ss.name, pillar: pillarNames[i], meaning: ss.meaning })
      }
    }
  }

  // Day Master strength
  const season = birthMonth
  const seasonStrength: Record<string, Record<string, string>> = {
    '木': { 'spring': '得令·旺', 'summer': '休囚·弱', 'autumn': '死绝·极弱', 'winter': '相·次旺' },
    '火': { 'spring': '相·次旺', 'summer': '得令·旺', 'autumn': '休囚·弱', 'winter': '死绝·极弱' },
    '土': { 'spring': '死绝·极弱', 'summer': '相·次旺', 'autumn': '休囚·弱', 'winter': '休囚·弱' },
    '金': { 'spring': '休囚·弱', 'summer': '死绝·极弱', 'autumn': '得令·旺', 'winter': '休囚·弱' },
    '水': { 'spring': '休囚·弱', 'summer': '死绝·极弱', 'autumn': '相·次旺', 'winter': '得令·旺' },
  }
  const seasonKey = season >= 3 && season <= 5 ? 'spring' : season >= 6 && season <= 8 ? 'summer'
    : season >= 9 && season <= 11 ? 'autumn' : 'winter'
  const strength = seasonStrength[dayElement]?.[seasonKey] || '平'

  // Luck pillars
  const luckPillars: { age: number; years: string; stem: string; branch: string; ganZhi: string; element: string }[] = []
  const maleForward = gender === 'male'
  const startAge = (birthYear + birthMonth + birthDay) % 8 + 2
  const direction = (yearStemIdx % 2 === 0) === maleForward ? 1 : -1
  for (let i = 0; i < 8; i++) {
    const luckAge = startAge + i * 10
    const stemI = ((monthStemIdx + direction * (i + 1)) % 10 + 10) % 10
    const branchI = ((monthBranchIdx + direction * (i + 1)) % 12 + 12) % 12
    const gz = heavenlyStems[stemI] + earthlyBranches[branchI]
    luckPillars.push({
      age: luckAge, years: `${birthYear + luckAge}-${birthYear + luckAge + 9}`,
      stem: heavenlyStems[stemI], branch: earthlyBranches[branchI],
      ganZhi: gz, element: stemElement[heavenlyStems[stemI]],
    })
  }

  // Current year luck (2026)
  const currentYear = new Date().getFullYear()
  const currentYearStemIdx = (currentYear - 4) % 10
  const currentYearBranchIdx = (currentYear - 4) % 12
  const currentYearPillar = heavenlyStems[currentYearStemIdx] + earthlyBranches[currentYearBranchIdx]
  const currentYearTenGod = tenGods[((currentYearStemIdx - dayStemIdx + 10) * 5 + 5) % 10]
  const currentYearElement = stemElement[heavenlyStems[currentYearStemIdx]]

  // Lucky elements based on chart balance
  const weakestElement = Object.entries(elementPercent).sort((a, b) => a[1] - b[1])[0][0]
  const strongestElement = Object.entries(elementPercent).sort((a, b) => b[1] - a[1])[0][0]
  const generateCycle: Record<string, string> = { '木':'水','火':'木','土':'火','金':'土','水':'金' }
  const luckyElement = generateCycle[dayElement] || '水'
  const supplementElement = elementPercent[luckyElement]! < 25 ? luckyElement : weakestElement

  return {
    yearPillar, monthPillar, dayPillar, hourPillar,
    dayGan, dayElement, dayProfile,
    pillars: [
      { name: '年柱', ganZhi: yearPillar, gan: yearGan, zhi: yearZhi, tenGod: yearTenGod, nayin: yearNayin,
        ganElement: stemElement[yearGan], zhiElement: branchElement[yearZhi],
        ganYinYang: stemYinYang[yearGan], zhiYinYang: '' },
      { name: '月柱', ganZhi: monthPillar, gan: monthGan, zhi: monthZhi, tenGod: monthTenGod, nayin: monthNayin,
        ganElement: stemElement[monthGan], zhiElement: branchElement[monthZhi],
        ganYinYang: stemYinYang[monthGan], zhiYinYang: '' },
      { name: '日柱', ganZhi: dayPillar, gan: dayGan, zhi: dayZhi, tenGod: '日主', nayin: dayNayin,
        ganElement: stemElement[dayGan], zhiElement: branchElement[dayZhi],
        ganYinYang: stemYinYang[dayGan], zhiYinYang: '' },
      { name: '时柱', ganZhi: hourPillar, gan: hourGan, zhi: hourZhi, tenGod: hourTenGod, nayin: hourNayin,
        ganElement: stemElement[hourGan], zhiElement: branchElement[hourZhi],
        ganYinYang: stemYinYang[hourGan], zhiYinYang: '' },
    ],
    elementDistribution: elementPercent,
    elementCount,
    dayMasterStrength: strength,
    foundShensha,
    luckPillars,
    startAge,
    currentYear: {
      year: currentYear, pillar: currentYearPillar, tenGod: currentYearTenGod,
      element: currentYearElement, score: (birthDay + new Date().getDate()) % 40 + 60,
    },
    luckyElement, supplementElement, strongestElement, weakestElement,
    gender,
    birthInfo: { year: birthYear, month: birthMonth, day: birthDay, hour: birthHour },
  }
}

export function getDailyFortune(seed?: string): {
  overall: number
  love: number
  career: number
  wealth: number
  health: number
  luckyColor: string
  luckyNumber: number
  description: string
} {
  const date = new Date()
  const daySeed = seed || date.toISOString().slice(0, 10)
  const hash = simpleHash(daySeed)

  const colors = ['紫罗兰', '金色', '深蓝', '翠绿', '玫瑰红', '琥珀', '银灰', '珊瑚']
  const descriptions = [
    '今天你的直觉特别敏锐，适合做出重要决策。宇宙能量与你同在，把握时机大胆行动。',
    '宜静不宜动的一天，适合反思和内省。晚些时候会有意外惊喜等待着你。',
    '人际关系迎来转机，一次偶然的相遇可能带来深远影响。保持开放的心态。',
    '创造力达到峰值，适合开启新项目或学习新技能。财运方面有小幅进账。',
    '今日能量场较为波动，建议放慢节奏。傍晚后运势回升，适合社交活动。',
    '贵人运旺盛的一天，可能在工作中得到赏识。感情方面会有甜蜜互动。',
  ]

  return {
    overall: (hash % 40) + 60,
    love: ((hash * 3) % 40) + 55,
    career: ((hash * 7) % 45) + 50,
    wealth: ((hash * 11) % 40) + 55,
    health: ((hash * 13) % 30) + 65,
    luckyColor: colors[hash % colors.length],
    luckyNumber: (hash % 9) + 1,
    description: descriptions[hash % descriptions.length],
  }
}

export function getZodiacFortune(signIndex: number) {
  const date = new Date()
  const seed = `${signIndex}-${date.toISOString().slice(0, 10)}`
  return getDailyFortune(seed)
}

export function getRichZodiacFortune(zodiacName: string) {
  const date = new Date()
  const seed = `rich-cn-${zodiacName}-${date.toISOString().slice(0, 10)}`
  const hash = simpleHash(seed)
  const details = zodiacDetails[zodiacName]

  const month = date.getMonth() + 1

  const monthlyOverview = [
    '本月运势整体上扬，多个领域都有积极信号。保持乐观开放的心态，好运自会降临。',
    '本月能量场较为平稳，适合沉淀与积累。不宜冒进，稳扎稳打反有意外收获。',
    '本月迎来重要转折点，此前困扰你的问题将有望化解。把握中旬的机遇窗口期。',
    '贵人运旺盛的一个月，人际关系成为成功关键。多参加社交活动，拓展人脉圈。',
    '本月需要特别注意压力管理，避免过度操劳。下旬事业运回升，前期付出开始回报。',
  ]

  const loveDescriptions = [
    `单身者本月桃花运${hash % 3 === 0 ? '旺盛' : '平稳'}，${hash % 3 === 0 ? '在社交场合容易吸引异性关注，' : '虽无强烈桃花信号，但在日常中会积累好感。'}已有伴侣者感情${hash % 2 === 0 ? '甜蜜升温' : '需要多些耐心沟通'}。`,
    `情感方面本月${hash % 2 === 0 ? '利于修复关系' : '易有小摩擦'}。建议${hash % 2 === 0 ? '多安排二人世界的时光' : '换位思考，避免小情绪累积'}。单身者${hash % 3 === 0 ? '有望通过朋友介绍结识新对象' : '适合先完善自我'}。`,
  ]

  const careerDescriptions = [
    `职场运势${hash % 3 === 0 ? '一路走高' : hash % 3 === 1 ? '稳中向上' : '需防小人'}。${month}月是${hash % 2 === 0 ? '展现能力的绝佳时机' : '积累沉淀的关键期'}，建议${hash % 3 === 0 ? '主动争取重要项目' : '专注于提升专业技能'}。`,
    `事业方面${hash % 2 === 0 ? '有新的合作机会出现' : '宜保持当前节奏'}。与同事的沟通${hash % 3 === 0 ? '格外顺畅' : '需注意方式方法'}，团队协作中${hash % 2 === 0 ? '你将扮演关键角色' : '保持低调务实更能赢得信任'}。`,
  ]

  const wealthDescriptions = [
    `财运${hash % 3 === 0 ? '惊喜不断' : hash % 3 === 1 ? '稳中有升' : '需谨慎理财'}。${hash % 2 === 0 ? '正财和偏财均有进账' : '正财稳定，投资需谨慎'}。${month}月适合${hash % 3 === 0 ? '适度扩大投资' : '保守观望'}。`,
    `财务方面${hash % 2 === 0 ? '有额外收入的可能' : '以守成为主'}。${hash % 3 === 0 ? '此前的一笔投资有望获得回报' : '避免冲动消费'}，建议${hash % 2 === 0 ? '做好财务规划以备不时之需' : '关注长期理财而非短期投机'}。`,
  ]

  const healthDescriptions = [
    `健康方面${hash % 3 === 0 ? '精力充沛' : hash % 3 === 1 ? '总体良好' : '需多加留意'}。${hash % 2 === 0 ? '适合开始新的运动计划' : '注意劳逸结合'}，${hash % 3 === 0 ? '睡眠质量明显提升' : '避免熬夜和过度透支'}。`,
    `身体层面${hash % 2 === 0 ? '状态良好' : '需适当调养'}。重点关注${['消化系统','呼吸系统','颈椎腰椎','免疫力'][hash % 4]}。建议${hash % 3 === 0 ? '多参加户外活动' : '保持规律作息'}。`,
  ]

  return {
    zodiac: zodiacName,
    detail: details,
    date: date.toISOString().slice(0, 10),
    overall: (hash % 40) + 60,
    love: ((hash * 3) % 40) + 55,
    career: ((hash * 7) % 45) + 50,
    wealth: ((hash * 11) % 40) + 55,
    health: ((hash * 13) % 30) + 65,
    social: ((hash * 17) % 35) + 60,
    overallDescription: monthlyOverview[hash % monthlyOverview.length],
    loveDescription: loveDescriptions[hash % loveDescriptions.length],
    careerDescription: careerDescriptions[hash % careerDescriptions.length],
    wealthDescription: wealthDescriptions[hash % wealthDescriptions.length],
    healthDescription: healthDescriptions[hash % healthDescriptions.length],
  }
}

export function calculateBazi(birthYear: number, birthMonth: number, birthDay: number, birthHour: number, gender: 'male' | 'female') {
  const yearStemIndex = (birthYear - 4) % 10
  const yearBranchIndex = (birthYear - 4) % 12
  const monthStemIndex = (yearStemIndex * 2 + birthMonth) % 10
  const monthBranchIndex = (birthMonth + 1) % 12
  const dayStemIndex = (birthYear + birthMonth + birthDay) % 10
  const dayBranchIndex = (birthYear + birthMonth + birthDay) % 12
  const hourBranchIndex = Math.floor(birthHour / 2) % 12
  const hourStemIndex = (dayStemIndex * 2 + hourBranchIndex) % 10

  const yearPillar = heavenlyStems[yearStemIndex] + earthlyBranches[yearBranchIndex]
  const monthPillar = heavenlyStems[monthStemIndex] + earthlyBranches[monthBranchIndex]
  const dayPillar = heavenlyStems[dayStemIndex] + earthlyBranches[dayBranchIndex]
  const hourPillar = heavenlyStems[hourStemIndex] + earthlyBranches[hourBranchIndex]

  const dayStem = heavenlyStems[dayStemIndex]
  const elementMap: Record<string, string> = {
    '甲': '木', '乙': '木', '丙': '火', '丁': '火', '戊': '土',
    '己': '土', '庚': '金', '辛': '金', '壬': '水', '癸': '水',
  }
  const dayElement = elementMap[dayStem] || '土'

  const shenList = ['正官', '七杀', '正印', '偏印', '比肩', '劫财', '食神', '伤官', '正财', '偏财']
  const shiShen: string[] = []
  for (let i = 0; i < 4; i++) {
    const si = [yearStemIndex, monthStemIndex, dayStemIndex, hourStemIndex][i]
    const diff = (si - dayStemIndex + 10) % 10
    shiShen.push(shenList[diff % 10])
  }

  const fateSummary = generateBaziSummary(dayElement, gender)

  return {
    yearPillar, monthPillar, dayPillar, hourPillar,
    dayElement,
    shiShen: { year: shiShen[0], month: shiShen[1], day: shiShen[2], hour: shiShen[3] },
    fateSummary,
    pillars: [
      { name: '年柱', ganZhi: yearPillar, shiShen: shiShen[0] },
      { name: '月柱', ganZhi: monthPillar, shiShen: shiShen[1] },
      { name: '日柱', ganZhi: dayPillar, shiShen: shiShen[2] },
      { name: '时柱', ganZhi: hourPillar, shiShen: shiShen[3] },
    ],
  }
}

function generateBaziSummary(dayElement: string, gender: string) {
  const summaries: Record<string, string[]> = {
    '木': [
      '日主为木，如参天大树，生命力顽强，具有不断向上生长的特质。为人正直，有原则，重情义。',
    ],
    '火': [
      '日主为火，热情奔放，充满活力与感染力。具有领导才能，善于激励和带动他人。',
    ],
    '土': [
      '日主为土，厚重稳健，值得信赖。做事踏实，具有强大的包容心和责任心。',
    ],
    '金': [
      '日主为金，刚毅果断，有决断力。注重规则和秩序，追求效率和结果。',
    ],
    '水': [
      '日主为水，智慧灵动，适应力强。思维敏捷，善于沟通，具有艺术天赋。',
    ],
  }
  return summaries[dayElement]?.[0] || '命格独特，蕴含多种可能。'
}

export function drawLots(): { number: number; level: string; poem: string; explanation: string } {
  const num = Math.floor(Math.random() * 100) + 1
  const levels = ['上上签', '上签', '中签', '下签', '下下签']
  const threshold = num > 85 ? 0 : num > 65 ? 1 : num > 35 ? 2 : num > 15 ? 3 : 4

  const poems = [
    '龙游浅水戏明珠，凤舞九天展宏图。紫气东来祥瑞降，春风得意马蹄徐。',
    '青山隐隐水迢迢，秋月春花各有朝。莫问前程多少路，淡然心境自逍遥。',
    '云开雾散见青天，柳暗花明又一年。守得初心终有报，何须急进苦争先。',
    '风起萍踪水自流，浮生若梦几多愁。且将烦恼随风去，明日朝阳解旧忧。',
    '古道西风瘦马迟，枯藤老树暮鸦栖。沉舟侧畔千帆过，病树前头万木萋。',
  ]

  const explanations = [
    '大吉之兆。你所求之事即将迎来突破性进展，贵人已在路上。适合大胆行动，把握良机。',
    '中吉之象。整体向好，但需耐心等待合适时机。建议保持现状，伺机而动。',
    '平顺之运。不疾不徐，稳扎稳打是最佳策略。凡事有舍有得，不必过于计较一时得失。',
    '待机之时。当前可能遇到一些波折，但这只是暂时的。调整心态，重新出发。',
    '谨慎行事。宜静不宜动，适合沉淀和反思。困难是成长的养分，风雨过后必有彩虹。',
  ]

  return {
    number: num,
    level: levels[threshold],
    poem: poems[threshold],
    explanation: explanations[threshold],
  }
}

export function xiaoLiuRen(): { method: string; result: string; interpretation: string } {
  const results = ['大安', '留连', '速喜', '赤口', '小吉', '空亡']
  const idx = Math.floor(Math.random() * 6)

  const interpretations: Record<string, string> = {
    '大安': '诸事安稳，平安顺遂。求财向南方，失物去不远。',
    '留连': '事难成就，去者未归。宜守不宜攻，静待时机。',
    '速喜': '喜事将至，求谋可成。南方见喜，行事迅速。',
    '赤口': '口舌是非，官非勿为。谨言慎行，退一步海阔天空。',
    '小吉': '凡事可谋，皆大欢喜。病者无妨，行者归期将至。',
    '空亡': '谋事落空，劳而无功。阴人多忌，诸事宜谨慎。',
  }

  return {
    method: '小六壬掌诀',
    result: results[idx],
    interpretation: interpretations[results[idx]],
  }
}

function simpleHash(str: string): number {
  let hash = 0
  for (let i = 0; i < str.length; i++) {
    hash = ((hash << 5) - hash + str.charCodeAt(i)) | 0
  }
  return Math.abs(hash)
}

export function getAuspiciousDay(year: number, month: number): {
  days: { date: string; suitable: string[]; unsuitable: string[]; score: number }[]
} {
  const daysInMonth = new Date(year, month, 0).getDate()
  const allSuitable = ['嫁娶', '出行', '搬家', '开业', '动土', '签约', '旅行', '祭祀']
  const allUnsuitable = ['安葬', '诉讼', '远行', '嫁娶', '动土', '开业']

  const days = []
  for (let d = 1; d <= daysInMonth; d++) {
    const seed = simpleHash(`${year}-${month}-${d}`)
    const score = (seed % 60) + 40
    const suitableCount = (seed % 4) + 2
    const unsuitableCount = (seed % 3) + 1
    const suitable: string[] = []
    const unsuitable: string[] = []
    const shuffled = [...allSuitable].sort(() => simpleHash(`${seed}-a`) - 500)
    for (let i = 0; i < suitableCount; i++) suitable.push(shuffled[i])
    const shuffledU = [...allUnsuitable].sort(() => simpleHash(`${seed}-b`) - 500)
    for (let i = 0; i < unsuitableCount; i++) {
      const item = shuffledU[i]
      if (!suitable.includes(item)) unsuitable.push(item)
    }
    days.push({
      date: `${year}-${String(month).padStart(2, '0')}-${String(d).padStart(2, '0')}`,
      suitable,
      unsuitable,
      score,
    })
  }
  return { days }
}

export function calculateLifeNumber(birthDate: string): {
  lifeNumber: number
  traits: string
  soulUrge: number
  personality: number
  destinyNumber: number
} {
  const digits = birthDate.replace(/-/g, '').split('').map(Number)
  let sum = digits.reduce((a, b) => a + b, 0)
  while (sum > 9 && sum !== 11 && sum !== 22 && sum !== 33) {
    sum = String(sum).split('').map(Number).reduce((a, b) => a + b, 0)
  }

  const traitsMap: Record<number, string> = {
    1: '开创者——独立自信，具有领导天赋。你天生就是引领者，敢于走自己的路。',
    2: '协调者——温和敏感，善于合作。你是天生的外交家，在团队中不可或缺。',
    3: '表达者——创意无限，充满魅力。你的表达能力出众，艺术是你的天赋领域。',
    4: '建设者——踏实可靠，注重秩序。你是一步一个脚印的实干家。',
    5: '自由者——热爱冒险，适应力强。你渴望自由，不喜欢被束缚。',
    6: '守护者——充满爱心，责任感强。你是温暖的家庭守护者。',
    7: '思考者——善于分析，追求真理。你对世界充满好奇心，是智慧的探索者。',
    8: '成就者——雄心勃勃，善于管理。你对权力和财富有天然的掌控力。',
    9: '人道者——博爱宽厚，理想主义。你心怀天下，乐于奉献。',
    11: '启迪者——直觉超强，精神领袖。你是大师数字，承载着更高的使命。',
    22: '大师建设者——远见卓识，能成大事。你有将梦想变为现实的能力。',
    33: '宇宙导师——无私之爱，最高智慧。你拥有罕见的精神领导力。',
  }

  return {
    lifeNumber: sum,
    traits: traitsMap[sum] || '独特的生命能量组合。',
    soulUrge: ((digits[1] || 0) + (digits[3] || 0) + (digits[5] || 0)) % 9 + 1,
    personality: ((digits[0] || 0) + (digits[2] || 0) + (digits[4] || 0)) % 9 + 1,
    destinyNumber: (sum + (digits[0] || 0)) % 9 + 1,
  }
}

export function drawTarotCard(): {
  card: { id: number; name: string; en: string; meaning: string; reversed: string }
  isReversed: boolean
} {
  const cards = [
    { id: 0, name: '愚者', en: 'The Fool', meaning: '新的开始、冒险、天真', reversed: '鲁莽、轻率' },
    { id: 1, name: '魔术师', en: 'The Magician', meaning: '创造力、技能、意志力', reversed: '欺骗、能力滥用' },
    { id: 2, name: '女祭司', en: 'The High Priestess', meaning: '直觉、神秘、潜意识', reversed: '隐藏的秘密、沉默' },
    { id: 3, name: '女皇', en: 'The Empress', meaning: '丰饶、母性、美丽', reversed: '依赖、缺乏创造力' },
    { id: 4, name: '皇帝', en: 'The Emperor', meaning: '权威、稳定、领导力', reversed: '专制、失控' },
    { id: 5, name: '教皇', en: 'The Hierophant', meaning: '传统、信仰、教育', reversed: '束缚、反传统' },
    { id: 6, name: '恋人', en: 'The Lovers', meaning: '爱情、和谐、选择', reversed: '分离、诱惑' },
    { id: 7, name: '战车', en: 'The Chariot', meaning: '胜利、意志、前进', reversed: '失控、失败' },
    { id: 8, name: '力量', en: 'Strength', meaning: '勇气、耐心、内在力量', reversed: '软弱、失控' },
    { id: 9, name: '隐士', en: 'The Hermit', meaning: '内省、智慧、孤独', reversed: '孤立、逃避' },
    { id: 10, name: '命运之轮', en: 'Wheel of Fortune', meaning: '转机、命运、循环', reversed: '厄运、停滞' },
    { id: 11, name: '正义', en: 'Justice', meaning: '公正、真相、因果', reversed: '不公、逃避责任' },
    { id: 12, name: '倒吊人', en: 'The Hanged Man', meaning: '牺牲、换个角度、等待', reversed: '固执、徒劳' },
    { id: 13, name: '死神', en: 'Death', meaning: '结束、转变、新生', reversed: '抗拒改变、停滞' },
    { id: 14, name: '节制', en: 'Temperance', meaning: '平衡、调和、耐心', reversed: '失衡、过度' },
    { id: 15, name: '恶魔', en: 'The Devil', meaning: '欲望、束缚、物质', reversed: '解脱、觉醒' },
    { id: 16, name: '高塔', en: 'The Tower', meaning: '突变、崩溃、启示', reversed: '恐惧改变、困守' },
    { id: 17, name: '星星', en: 'The Star', meaning: '希望、灵感、治愈', reversed: '绝望、迷失' },
    { id: 18, name: '月亮', en: 'The Moon', meaning: '幻象、恐惧、潜意识', reversed: '真相揭露、恐惧消散' },
    { id: 19, name: '太阳', en: 'The Sun', meaning: '快乐、成功、活力', reversed: '暂时的挫折、消极' },
    { id: 20, name: '审判', en: 'Judgement', meaning: '重生、觉醒、召唤', reversed: '自我怀疑、拒绝召唤' },
    { id: 21, name: '世界', en: 'The World', meaning: '完成、圆满、成就', reversed: '未完成、延迟' },
  ]
  const idx = Math.floor(Math.random() * cards.length)
  const isReversed = Math.random() > 0.5
  return { card: cards[idx], isReversed }
}
