export const zodiacSigns = [
  { name: '白羊座', emoji: '♈', date: '3.21-4.19', element: '火', en: 'Aries' },
  { name: '金牛座', emoji: '♉', date: '4.20-5.20', element: '土', en: 'Taurus' },
  { name: '双子座', emoji: '♊', date: '5.21-6.21', element: '风', en: 'Gemini' },
  { name: '巨蟹座', emoji: '♋', date: '6.22-7.22', element: '水', en: 'Cancer' },
  { name: '狮子座', emoji: '♌', date: '7.23-8.22', element: '火', en: 'Leo' },
  { name: '处女座', emoji: '♍', date: '8.23-9.22', element: '土', en: 'Virgo' },
  { name: '天秤座', emoji: '♎', date: '9.23-10.23', element: '风', en: 'Libra' },
  { name: '天蝎座', emoji: '♏', date: '10.24-11.22', element: '水', en: 'Scorpio' },
  { name: '射手座', emoji: '♐', date: '11.23-12.21', element: '火', en: 'Sagittarius' },
  { name: '摩羯座', emoji: '♑', date: '12.22-1.19', element: '土', en: 'Capricorn' },
  { name: '水瓶座', emoji: '♒', date: '1.20-2.18', element: '风', en: 'Aquarius' },
  { name: '双鱼座', emoji: '♓', date: '2.19-3.20', element: '水', en: 'Pisces' },
];

export const chineseZodiac = [
  '鼠', '牛', '虎', '兔', '龙', '蛇',
  '马', '羊', '猴', '鸡', '狗', '猪',
];

export const zodiacDetails: Record<string, {
  emoji: string
  element: string
  yinYang: string
  traits: string[]
  compatible: string[]
  incompatible: string[]
  luckyColors: string[]
  luckyNumbers: number[]
  luckyDirections: string[]
  monthlyFortune: string
}> = {
  '鼠': { emoji: '🐭', element: '水', yinYang: '阳',
    traits: ['机智灵敏', '适应力强', '善于社交', '精明节俭'], compatible: ['牛','龙','猴'], incompatible: ['马','兔','羊'],
    luckyColors: ['蓝色','金色','绿色'], luckyNumbers: [2,3,8], luckyDirections: ['东南','东北'],
    monthlyFortune: '鼠年出生者，本月水星顺行，事业上有贵人相助。财运平稳，适合理财规划。' },
  '牛': { emoji: '🐮', element: '土', yinYang: '阴',
    traits: ['踏实稳重', '勤奋耐劳', '责任心强', '坚持原则'], compatible: ['鼠','蛇','鸡'], incompatible: ['羊','马','狗'],
    luckyColors: ['黄色','棕色','白色'], luckyNumbers: [1,4,9], luckyDirections: ['正北','南方'],
    monthlyFortune: '牛年出生者，本月土德当令，稳中求进。感情运上升，单身者有望邂逅良缘。' },
  '虎': { emoji: '🐯', element: '木', yinYang: '阳',
    traits: ['勇敢果断', '热情开朗', '富有领导力', '自信独立'], compatible: ['马','狗','猪'], incompatible: ['猴','蛇'],
    luckyColors: ['橙色','绿色','蓝色'], luckyNumbers: [1,3,7], luckyDirections: ['正东','正南'],
    monthlyFortune: '虎年出生者，本月木气生发，事业有新突破。注意控制急躁情绪，多听他人意见。' },
  '兔': { emoji: '🐰', element: '木', yinYang: '阴',
    traits: ['温柔细腻', '善解人意', '审美高雅', '谨慎机敏'], compatible: ['狗','猪','羊'], incompatible: ['鸡','鼠','龙'],
    luckyColors: ['粉色','紫色','绿色'], luckyNumbers: [3,4,6], luckyDirections: ['东南','西北'],
    monthlyFortune: '兔年出生者，本月花好月圆，人缘运势极佳。创意灵感丰富，适合艺术创作。' },
  '龙': { emoji: '🐲', element: '土', yinYang: '阳',
    traits: ['气宇轩昂', '志向远大', '热情慷慨', '天生领袖'], compatible: ['鼠','猴','鸡'], incompatible: ['狗','牛','兔'],
    luckyColors: ['金色','银色','红色'], luckyNumbers: [1,6,7], luckyDirections: ['正西','西北'],
    monthlyFortune: '龙年出生者，本月龙德星照，贵人运强。事业有推进之势，财运随之提升。' },
  '蛇': { emoji: '🐍', element: '火', yinYang: '阴',
    traits: ['智慧深沉', '洞察力强', '优雅神秘', '冷静沉着'], compatible: ['猴','鸡','牛'], incompatible: ['猪','虎'],
    luckyColors: ['红色','黑色','紫色'], luckyNumbers: [2,8,9], luckyDirections: ['西南','正南'],
    monthlyFortune: '蛇年出生者，本月火德旺盛，适合展现才华。注意避免口舌是非，谨言慎行。' },
  '马': { emoji: '🐴', element: '火', yinYang: '阳',
    traits: ['热情奔放', '自由不羁', '行动力强', '乐观积极'], compatible: ['虎','狗','羊'], incompatible: ['鼠','牛','兔'],
    luckyColors: ['红色','橙色','金色'], luckyNumbers: [2,3,7], luckyDirections: ['正南','西南'],
    monthlyFortune: '马年出生者，本月驿马星动，适合出差旅行。事业有新契机，宜把握时机。' },
  '羊': { emoji: '🐏', element: '土', yinYang: '阴',
    traits: ['温和善良', '富有同情心', '艺术天赋', '知足常乐'], compatible: ['兔','马','猪'], incompatible: ['牛','鼠','狗'],
    luckyColors: ['绿色','粉色','黄色'], luckyNumbers: [3,5,8], luckyDirections: ['正东','西南'],
    monthlyFortune: '羊年出生者，本月太阴星照，情绪敏感度上升。事业平稳发展，宜保持耐心。' },
  '猴': { emoji: '🐵', element: '金', yinYang: '阳',
    traits: ['聪明灵活', '幽默风趣', '创新力强', '善于解决问题'], compatible: ['鼠','龙','蛇'], incompatible: ['虎','猪'],
    luckyColors: ['白色','蓝色','金色'], luckyNumbers: [4,5,9], luckyDirections: ['西北','正西'],
    monthlyFortune: '猴年出生者，本月金水相生，社交运旺盛。创新思维活跃，事业有突破良机。' },
  '鸡': { emoji: '🐔', element: '金', yinYang: '阴',
    traits: ['精明细心', '讲究效率', '自信独立', '审美独到'], compatible: ['牛','龙','蛇'], incompatible: ['兔','狗'],
    luckyColors: ['金色','棕色','黄色'], luckyNumbers: [5,7,8], luckyDirections: ['正西','西南'],
    monthlyFortune: '鸡年出生者，本月金气收敛，适合整理规划。感情方面需多沟通，避免误会。' },
  '狗': { emoji: '🐶', element: '土', yinYang: '阳',
    traits: ['忠诚正直', '重情重义', '勇敢无畏', '正义感强'], compatible: ['虎','兔','马'], incompatible: ['龙','鸡','牛'],
    luckyColors: ['红色','绿色','紫色'], luckyNumbers: [3,4,9], luckyDirections: ['正东','西北'],
    monthlyFortune: '狗年出生者，本月忠诚星照，人际关系和谐。事业踏实前行，健康注意劳逸结合。' },
  '猪': { emoji: '🐷', element: '水', yinYang: '阴',
    traits: ['宽厚包容', '心地善良', '真诚待人', '享受生活'], compatible: ['兔','羊','虎'], incompatible: ['蛇','猴'],
    luckyColors: ['黄色','灰色','金色'], luckyNumbers: [2,5,8], luckyDirections: ['东北','西南'],
    monthlyFortune: '猪年出生者，本月福星高照，财运亨通。生活节奏放缓，适合休养生息。' },
}

export const zodiacYears: { name: string; years: number[] }[] = [
  { name: '鼠', years: [2020,2008,1996,1984,1972] },
  { name: '牛', years: [2021,2009,1997,1985,1973] },
  { name: '虎', years: [2022,2010,1998,1986,1974] },
  { name: '兔', years: [2023,2011,1999,1987,1975] },
  { name: '龙', years: [2024,2012,2000,1988,1976] },
  { name: '蛇', years: [2025,2013,2001,1989,1977] },
  { name: '马', years: [2014,2002,1990,1978,1966] },
  { name: '羊', years: [2015,2003,1991,1979,1967] },
  { name: '猴', years: [2016,2004,1992,1980,1968] },
  { name: '鸡', years: [2017,2005,1993,1981,1969] },
  { name: '狗', years: [2018,2006,1994,1982,1970] },
  { name: '猪', years: [2019,2007,1995,1983,1971] },
]

export const tarotCards = {
  majorArcana: [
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
  ],
};

export const dreamKeywords: Record<string, string> = {
  '水': '水象征情感与潜意识。梦到水代表你内心情绪波动，清澈的水表示心境平和，浑浊的水暗示困扰。',
  '飞': '飞翔代表对自由的渴望，或想要逃避现实压力。高飞表示自信满满，低飞则暗示缺乏安全感。',
  '蛇': '蛇象征转变与智慧，也可能代表隐藏的威胁。梦中蛇的行为反映了你对某种情况的直觉。',
  '死亡': '梦见死亡通常不代表真正的死亡，而是象征结束与新生，预示某个阶段的结束和新的开始。',
  '考试': '梦见考试反映现实中的压力和焦虑，尤其是对自我能力的怀疑。即便已经毕业多年也常做此梦。',
  '坠落': '坠落梦通常与失控感和不安全感有关。可能反映工作或感情中的压力。',
  '追逐': '被追逐的梦暗示你在逃避某个问题或情绪。追逐者往往代表你不敢面对的事情。',
  '牙齿': '梦见掉牙通常与外貌焦虑、沟通障碍或失去控制感有关。',
};

export const auspiciousActivities = [
  '嫁娶', '出行', '搬家', '开业', '动土',
  '安葬', '入宅', '订婚', '装修', '签约',
  '旅行', '求医', '上任', '种植', '祭祀',
];

export const lifeAspects = ['综合运势', '爱情运势', '事业学业', '财富运势', '健康运势', '人际关系'];
