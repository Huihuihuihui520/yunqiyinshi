import { FoodRisk } from '@/types'

/**
 * 高频食材本地风险数据库（初版约60条，涵盖最常见查询）
 * RED  = 明确禁忌，所有孕期阶段均应避免
 * YELLOW = 谨慎食用，部分阶段需回避或限量
 * GREEN = 安全推荐
 */
export const FOOD_DATABASE: FoodRisk[] = [
  // ===== 🔴 RED 明确禁忌 =====
  {
    id: 'alcohol',
    name: '酒精 / 含酒精饮品',
    aliases: ['啤酒', '红酒', '白酒', '黄酒', '米酒', '酒酿'],
    riskLevel: 'RED',
    reason: '酒精可穿越胎盘屏障，导致胎儿酒精综合征（FAS），引起神经发育障碍和畸形，无安全饮用量。',
    tcmProperty: '热',
    tcmAction: '活血通络',
    isTCMRisk: true,
    alternatives: ['无醇葡萄汁', '苹果醋饮（稀释）'],
    category: 'beverage',
    tags: ['禁忌', '胎儿发育'],
  },
  {
    id: 'raw-fish',
    name: '生鱼片 / 刺身',
    aliases: ['三文鱼刺身', '金枪鱼刺身', 'sashimi'],
    riskLevel: 'RED',
    reason: '生鱼可能含李斯特菌、寄生虫（异尖线虫）及汞，免疫力下降的孕妇风险极高。',
    alternatives: ['熟食鱼类（清蒸鲈鱼、鳕鱼）'],
    category: 'seafood',
    tags: ['生食风险', '寄生虫'],
  },
  {
    id: 'raw-meat',
    name: '生肉 / 半熟肉',
    aliases: ['溏心蛋', '七分熟牛排', '生牛肉'],
    riskLevel: 'RED',
    reason: '含沙门氏菌、弓形虫、大肠杆菌风险，可导致流产或胎儿先天感染。',
    alternatives: ['全熟肉类', '全熟鸡蛋'],
    category: 'meat',
    tags: ['生食风险', '弓形虫'],
  },
  {
    id: 'high-mercury-fish',
    name: '高汞鱼类',
    aliases: ['金枪鱼', '旗鱼', '鲨鱼', '剑鱼', '方头鱼', '马鲛鱼'],
    riskLevel: 'RED',
    reason: '高汞蓄积损害胎儿神经系统发育，建议整个孕期完全回避。',
    alternatives: ['低汞鱼类：三文鱼（熟食）、鳕鱼、鲈鱼、沙丁鱼、鲫鱼'],
    nutritionNote: '每周可食用2份（约280g）低汞鱼类以摄取DHA',
    category: 'seafood',
    tags: ['重金属', '神经毒性'],
  },
  {
    id: 'unpasteurized-cheese',
    name: '未经巴氏杀菌软奶酪',
    aliases: ['布里奶酪', '卡门贝尔', '羊奶酪'],
    riskLevel: 'RED',
    reason: '可能含李斯特菌，孕期感染李斯特菌可导致早产、流产或新生儿感染。',
    alternatives: ['巴氏杀菌硬质奶酪（车达、马苏里拉）', '经加热处理的软奶酪'],
    category: 'dairy',
    tags: ['李斯特菌', '食品安全'],
  },
  {
    id: 'licorice-root',
    name: '甘草 / 甘草制品',
    aliases: ['甘草片', '止咳糖浆（含甘草）'],
    riskLevel: 'RED',
    reason: '大量摄入甘草酸可升高皮质醇，影响胎儿大脑发育，与早产、低出生体重相关。',
    tcmProperty: '平',
    tcmAction: '补脾益气，清热解毒',
    isTCMRisk: true,
    category: 'herb',
    tags: ['中药风险', '孕期禁用'],
  },

  // ===== 中医药膳特别警告 =====
  {
    id: 'motherwort',
    name: '益母草',
    riskLevel: 'RED',
    reason: '益母草具有强烈的活血化瘀、兴奋子宫收缩作用，孕期服用可导致流产。',
    tcmProperty: '微寒',
    tcmAction: '活血调经，利水消肿，兴奋子宫',
    isTCMRisk: true,
    category: 'herb',
    tags: ['活血化瘀', '子宫收缩', '严禁'],
  },
  {
    id: 'safflower',
    name: '红花',
    riskLevel: 'RED',
    reason: '红花活血化瘀之力强，可刺激子宫收缩导致流产或早产。',
    tcmProperty: '温',
    tcmAction: '活血通经，散瘀止痛',
    isTCMRisk: true,
    category: 'herb',
    tags: ['活血化瘀', '严禁'],
  },
  {
    id: 'cinnamon-bark',
    name: '肉桂 / 桂皮（大量）',
    riskLevel: 'YELLOW',
    reason: '少量烹调调味（<5g/天）通常安全，但传统药膳中大剂量肉桂可刺激子宫。',
    tcmProperty: '热',
    tcmAction: '温阳散寒，活血通经',
    isTCMRisk: true,
    alternatives: ['少量使用无虞，勿服用肉桂补充剂或药膳大量配伍'],
    category: 'condiment',
    tags: ['剂量依赖', '中药风险'],
    stageOverrides: {
      'post-transfer-0-14': 'RED',
      'early-pregnancy-4-8': 'RED',
    },
  },
  {
    id: 'coix-seed',
    name: '薏米 / 薏苡仁',
    aliases: ['薏仁', '薏苡'],
    riskLevel: 'YELLOW',
    reason: '薏米具有利水渗湿作用，传统认为对子宫有兴奋作用，孕早期和移植后建议回避。',
    tcmProperty: '凉',
    tcmAction: '利水渗湿，健脾止泻',
    isTCMRisk: true,
    alternatives: ['糙米', '藜麦', '燕麦'],
    category: 'grain',
    tags: ['中药风险', '孕早期慎用'],
    stageOverrides: {
      'post-transfer-0-14': 'RED',
      'early-pregnancy-4-8': 'RED',
    },
  },
  {
    id: 'hawthorn',
    name: '山楂 / 山楂制品',
    aliases: ['山楂糕', '山楂片', '山楂汁'],
    riskLevel: 'YELLOW',
    reason: '山楂含有机酸，能促进子宫收缩，孕早期和移植后大量食用可能引发流产。',
    tcmProperty: '微温',
    tcmAction: '消食化积，活血化瘀',
    isTCMRisk: true,
    alternatives: ['苹果', '柑橘（适量）'],
    category: 'fruit',
    tags: ['活血', '孕早期慎用'],
    stageOverrides: {
      'post-transfer-0-14': 'RED',
      'early-pregnancy-4-8': 'RED',
    },
  },

  // ===== 🟡 YELLOW 谨慎食用 =====
  {
    id: 'canned-tuna',
    name: '金枪鱼罐头（长鳍/白色）',
    aliases: ['白色金枪鱼罐头'],
    riskLevel: 'YELLOW',
    reason: '长鳍金枪鱼汞含量较高，每周不超过1份（约85g）。块状长鳍金枪鱼(<170g/周)较安全。',
    alternatives: ['低汞罐头鱼：沙丁鱼罐头、鲭鱼罐头（短鳍金枪鱼罐头也需限量）'],
    category: 'seafood',
    tags: ['限量', '汞含量'],
  },
  {
    id: 'caffeine',
    name: '咖啡因',
    aliases: ['咖啡', '浓茶', '红茶', '绿茶', '能量饮料'],
    riskLevel: 'YELLOW',
    reason: '咖啡因可过胎盘，高摄入（>200mg/天）与流产风险增加相关。每天限200mg以内（约一杯中杯拿铁）。',
    alternatives: ['无咖啡因咖啡', '淡柠檬水', '花草茶（需确认无禁忌草药）'],
    category: 'beverage',
    tags: ['限量', '流产风险'],
    stageOverrides: {
      'post-transfer-0-14': 'RED',
    },
  },
  {
    id: 'processed-deli-meat',
    name: '熟食切片肉 / 火腿冷盘',
    aliases: ['熏肉', '培根', '午餐肉', '香肠'],
    riskLevel: 'YELLOW',
    reason: '冷熟食有李斯特菌风险，建议加热至冒热气（>74°C）再食用，减少风险。',
    alternatives: ['新鲜烹制的熟肉'],
    category: 'meat',
    tags: ['李斯特菌', '加热处理'],
  },
  {
    id: 'herbal-tea',
    name: '含药材花草茶',
    aliases: ['益母草茶', '当归茶', '红花茶', '驱寒姜枣茶（大量）'],
    riskLevel: 'YELLOW',
    reason: '多种草药（益母草、当归、红花等）在孕期可能有子宫收缩风险，需仔细甄别成分。',
    isTCMRisk: true,
    alternatives: ['菊花茶（适量）', '玫瑰花茶（少量）', '陈皮茶（少量）'],
    category: 'beverage',
    tags: ['中药成分', '需甄别'],
    stageOverrides: {
      'post-transfer-0-14': 'RED',
    },
  },
  {
    id: 'unpasteurized-juice',
    name: '未经灭菌的鲜榨果汁',
    riskLevel: 'YELLOW',
    reason: '未经巴氏杀菌的鲜榨果汁可能含大肠杆菌和沙门氏菌，建议饮用巴氏杀菌果汁或自制即饮。',
    alternatives: ['自制即榨即饮', '巴氏杀菌100%果汁'],
    category: 'beverage',
    tags: ['食品安全'],
  },
  {
    id: 'sprouts',
    name: '豆芽 / 苜蓿芽 / 萝卜芽（生食）',
    riskLevel: 'YELLOW',
    reason: '发芽类蔬菜生食时细菌（沙门氏菌、大肠杆菌）污染风险高，建议充分炒熟食用。',
    alternatives: ['充分加热后的豆芽炒菜'],
    category: 'vegetable',
    tags: ['生食风险'],
  },

  // ===== 🟢 GREEN 安全推荐 =====
  {
    id: 'salmon-cooked',
    name: '三文鱼（熟食）',
    riskLevel: 'GREEN',
    reason: '低汞、高DHA优质蛋白质，对胎儿大脑发育极佳。需完全熟透。',
    nutritionNote: '每周2份（280g），DHA来源首选',
    category: 'seafood',
    tags: ['DHA', '优质蛋白'],
  },
  {
    id: 'folic-acid-foods',
    name: '深绿叶蔬菜',
    aliases: ['菠菜', '西兰花', '羽衣甘蓝', '芦笋', '莴苣'],
    riskLevel: 'GREEN',
    reason: '富含叶酸（B9），预防神经管缺陷首选食物，同时补充铁和维生素C。',
    nutritionNote: '每天2份以上，叶酸含量丰富',
    category: 'vegetable',
    tags: ['叶酸', '铁', '优先推荐'],
  },
  {
    id: 'avocado',
    name: '牛油果',
    riskLevel: 'GREEN',
    reason: '富含健康不饱和脂肪、叶酸、维生素K和钾，是孕期最佳食材之一。',
    nutritionNote: '每天半个，提供优质脂肪和叶酸',
    category: 'fruit',
    tags: ['叶酸', '优质脂肪', '优先推荐'],
  },
  {
    id: 'eggs-cooked',
    name: '鸡蛋（全熟）',
    riskLevel: 'GREEN',
    reason: '全熟鸡蛋是优质蛋白、胆碱（促进胎儿脑发育）的最佳来源之一。',
    nutritionNote: '每天1-2个，胆碱优质来源',
    category: 'dairy',
    tags: ['蛋白质', '胆碱', '优先推荐'],
  },
  {
    id: 'walnuts',
    name: '核桃',
    riskLevel: 'GREEN',
    reason: '富含ALA（植物型Omega-3）、蛋白质和抗氧化剂，助力胎儿大脑发育。',
    nutritionNote: '每天3-5个，不可过量（热量高）',
    category: 'snack',
    tags: ['Omega-3', '脑发育'],
  },
  {
    id: 'sweet-potato',
    name: '红薯 / 地瓜',
    riskLevel: 'GREEN',
    reason: '富含β-胡萝卜素（维生素A前体）、膳食纤维，缓解便秘，血糖指数适中。',
    category: 'vegetable',
    tags: ['维生素A', '膳食纤维'],
  },
  {
    id: 'oats',
    name: '燕麦 / 燕麦片',
    riskLevel: 'GREEN',
    reason: '全谷物，富含膳食纤维、B族维生素、铁和锌，有助于稳定血糖。',
    alternatives: [],
    category: 'grain',
    tags: ['全谷物', '血糖稳定'],
  },
  {
    id: 'yogurt',
    name: '酸奶（巴氏杀菌）',
    riskLevel: 'GREEN',
    reason: '优质蛋白和钙的来源，益生菌有助于孠道健康，选择巴氏杀菌产品。',
    nutritionNote: '每天1-2杯，钙质优质来源',
    category: 'dairy',
    tags: ['钙', '益生菌', '优先推荐'],
  },
  {
    id: 'lentils',
    name: '扁豆 / 红豆 / 绿豆',
    riskLevel: 'GREEN',
    reason: '植物蛋白+铁+叶酸三合一，且膳食纤维丰富，孕期理想豆类选择。',
    nutritionNote: '每周3-4次，植物铁来源',
    category: 'grain',
    tags: ['叶酸', '铁', '植物蛋白'],
  },
]

// ===== 搜索功能 =====
export function searchFoods(query: string): FoodRisk[] {
  const q = query.trim().toLowerCase()
  if (!q) return []

  return FOOD_DATABASE.filter((food) => {
    const names = [food.name, ...(food.aliases ?? [])].map((n) => n.toLowerCase())
    return names.some((n) => n.includes(q))
  })
}

export function getFoodById(id: string): FoodRisk | undefined {
  return FOOD_DATABASE.find((f) => f.id === id)
}

export function getFoodsByRisk(level: FoodRisk['riskLevel']): FoodRisk[] {
  return FOOD_DATABASE.filter((f) => f.riskLevel === level)
}

export function getTCMRiskFoods(): FoodRisk[] {
  return FOOD_DATABASE.filter((f) => f.isTCMRisk)
}
