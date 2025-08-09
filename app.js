// Minnan (Quanzhou accent) learning · v5 (PWA + 200 entries + CSV import)
const CATEGORIES = [
  "问候与寒暄",
  "日常交流",
  "时间与数字",
  "饮食与购物",
  "交通与位置",
  "求助与紧急",
  "天气与环境",
  "家庭与人际",
  "常用动词与形容词",
  "常见句型"
];

const PHRASES = [
  {
    "id": "greet_01",
    "zh": "你好",
    "hanji": "汝好",
    "romanization": "Lú hó",
    "en": "Hello",
    "audio": "",
    "category": "问候与寒暄"
  },
  {
    "id": "greet_02",
    "zh": "早安",
    "hanji": "早起",
    "romanization": "Chá-khí",
    "en": "Good morning",
    "audio": "",
    "category": "问候与寒暄"
  },
  {
    "id": "greet_03",
    "zh": "午安",
    "hanji": "中晏",
    "romanization": "Tiong-àn",
    "en": "Good afternoon",
    "audio": "",
    "category": "问候与寒暄"
  },
  {
    "id": "greet_04",
    "zh": "晚安",
    "hanji": "暝安",
    "romanization": "Mê-àn",
    "en": "Good night",
    "audio": "",
    "category": "问候与寒暄"
  },
  {
    "id": "greet_05",
    "zh": "好久不见",
    "hanji": "好久袂見",
    "romanization": "Hó kú bē kìⁿ",
    "en": "Long time no see",
    "audio": "",
    "category": "问候与寒暄"
  },
  {
    "id": "greet_06",
    "zh": "见面欢喜",
    "hanji": "見面歡喜",
    "romanization": "Kiàn-bīn hoann-hí",
    "en": "Nice to meet you",
    "audio": "",
    "category": "问候与寒暄"
  },
  {
    "id": "greet_07",
    "zh": "谢谢",
    "hanji": "多謝",
    "romanization": "To-siā",
    "en": "Thank you",
    "audio": "",
    "category": "问候与寒暄"
  },
  {
    "id": "greet_08",
    "zh": "不客气",
    "hanji": "免客氣",
    "romanization": "Bián kheh-khì",
    "en": "You're welcome",
    "audio": "",
    "category": "问候与寒暄"
  },
  {
    "id": "greet_09",
    "zh": "对不起",
    "hanji": "歹勢",
    "romanization": "Pháiⁿ-sè",
    "en": "Sorry",
    "audio": "",
    "category": "问候与寒暄"
  },
  {
    "id": "greet_10",
    "zh": "没关系",
    "hanji": "無要緊",
    "romanization": "Bô iàu-kín",
    "en": "It's okay",
    "audio": "",
    "category": "问候与寒暄"
  },
  {
    "id": "greet_11",
    "zh": "请",
    "hanji": "請",
    "romanization": "Chhiáⁿ",
    "en": "Please",
    "audio": "",
    "category": "问候与寒暄"
  },
  {
    "id": "greet_12",
    "zh": "麻烦你",
    "hanji": "麻煩汝",
    "romanization": "Môa-hoân lú",
    "en": "Please help",
    "audio": "",
    "category": "问候与寒暄"
  },
  {
    "id": "greet_13",
    "zh": "恭喜",
    "hanji": "恭喜",
    "romanization": "Kiong-hí",
    "en": "Congratulations",
    "audio": "",
    "category": "问候与寒暄"
  },
  {
    "id": "greet_14",
    "zh": "辛苦了",
    "hanji": "艱苦啊",
    "romanization": "Kan-khó͘--ah",
    "en": "Thanks for your hard work",
    "audio": "",
    "category": "问候与寒暄"
  },
  {
    "id": "greet_15",
    "zh": "新年快乐",
    "hanji": "新年快樂",
    "romanization": "Sin-nî khoài-lo̍k",
    "en": "Happy New Year",
    "audio": "",
    "category": "问候与寒暄"
  },
  {
    "id": "greet_16",
    "zh": "生日快乐",
    "hanji": "出世日快樂",
    "romanization": "Chhut-sì-ji̍t khoài-lo̍k",
    "en": "Happy Birthday",
    "audio": "",
    "category": "问候与寒暄"
  },
  {
    "id": "greet_17",
    "zh": "祝你健康",
    "hanji": "祝汝健康",
    "romanization": "Chiok lú kiān-khong",
    "en": "Wish you health",
    "audio": "",
    "category": "问候与寒暄"
  },
  {
    "id": "greet_18",
    "zh": "加油",
    "hanji": "加油",
    "romanization": "Ka-iû",
    "en": "Keep going",
    "audio": "",
    "category": "问候与寒暄"
  },
  {
    "id": "greet_19",
    "zh": "小心",
    "hanji": "細膩",
    "romanization": "Sè-jī",
    "en": "Be careful",
    "audio": "",
    "category": "问候与寒暄"
  },
  {
    "id": "greet_20",
    "zh": "保重",
    "hanji": "保重",
    "romanization": "Pó͘-tiōng",
    "en": "Take care",
    "audio": "",
    "category": "问候与寒暄"
  },
  {
    "id": "daily_01",
    "zh": "是",
    "hanji": "是",
    "romanization": "Sī",
    "en": "Yes",
    "audio": "",
    "category": "日常交流"
  },
  {
    "id": "daily_02",
    "zh": "不是",
    "hanji": "袂是",
    "romanization": "Bē-sī",
    "en": "No / not",
    "audio": "",
    "category": "日常交流"
  },
  {
    "id": "daily_03",
    "zh": "有",
    "hanji": "有",
    "romanization": "Ū",
    "en": "Have",
    "audio": "",
    "category": "日常交流"
  },
  {
    "id": "daily_04",
    "zh": "没有",
    "hanji": "無",
    "romanization": "Bô",
    "en": "Don't have",
    "audio": "",
    "category": "日常交流"
  },
  {
    "id": "daily_05",
    "zh": "好",
    "hanji": "好",
    "romanization": "Hó",
    "en": "Good",
    "audio": "",
    "category": "日常交流"
  },
  {
    "id": "daily_06",
    "zh": "不好",
    "hanji": "毋好",
    "romanization": "M̄ hó",
    "en": "Not good",
    "audio": "",
    "category": "日常交流"
  },
  {
    "id": "daily_07",
    "zh": "可以",
    "hanji": "通",
    "romanization": "Thang",
    "en": "Can / may",
    "audio": "",
    "category": "日常交流"
  },
  {
    "id": "daily_08",
    "zh": "不可以",
    "hanji": "毋通",
    "romanization": "M̄-thang",
    "en": "Cannot",
    "audio": "",
    "category": "日常交流"
  },
  {
    "id": "daily_09",
    "zh": "懂",
    "hanji": "曉",
    "romanization": "Hiáu",
    "en": "Understand",
    "audio": "",
    "category": "日常交流"
  },
  {
    "id": "daily_10",
    "zh": "不懂",
    "hanji": "毋曉",
    "romanization": "M̄-hiáu",
    "en": "Don't understand",
    "audio": "",
    "category": "日常交流"
  },
  {
    "id": "daily_11",
    "zh": "知道",
    "hanji": "知影",
    "romanization": "Chai-iánn",
    "en": "Know",
    "audio": "",
    "category": "日常交流"
  },
  {
    "id": "daily_12",
    "zh": "不知道",
    "hanji": "毋知影",
    "romanization": "M̄ chai-iánn",
    "en": "Don't know",
    "audio": "",
    "category": "日常交流"
  },
  {
    "id": "daily_13",
    "zh": "请再说一遍",
    "hanji": "請閣講一遍",
    "romanization": "Chhiáⁿ koh kóng tsi̍t pīⁿ",
    "en": "Please say again",
    "audio": "",
    "category": "日常交流"
  },
  {
    "id": "daily_14",
    "zh": "慢一点",
    "hanji": "慢一下",
    "romanization": "Bān tsi̍t-ē",
    "en": "Slower please",
    "audio": "",
    "category": "日常交流"
  },
  {
    "id": "daily_15",
    "zh": "快一点",
    "hanji": "較緊",
    "romanization": "Khah kín",
    "en": "Faster please",
    "audio": "",
    "category": "日常交流"
  },
  {
    "id": "daily_16",
    "zh": "等一下",
    "hanji": "頓一下",
    "romanization": "Tǔn tsi̍t-ē",
    "en": "Wait a moment",
    "audio": "",
    "category": "日常交流"
  },
  {
    "id": "daily_17",
    "zh": "哪里",
    "hanji": "佗位",
    "romanization": "Tó-uī",
    "en": "Where",
    "audio": "",
    "category": "日常交流"
  },
  {
    "id": "daily_18",
    "zh": "这里",
    "hanji": "遮",
    "romanization": "Tsia",
    "en": "Here",
    "audio": "",
    "category": "日常交流"
  },
  {
    "id": "daily_19",
    "zh": "那里",
    "hanji": "彼",
    "romanization": "Hit",
    "en": "There",
    "audio": "",
    "category": "日常交流"
  },
  {
    "id": "daily_20",
    "zh": "为什么",
    "hanji": "按怎",
    "romanization": "Án-choáⁿ",
    "en": "Why",
    "audio": "",
    "category": "日常交流"
  },
  {
    "id": "time_01",
    "zh": "今天",
    "hanji": "今旦",
    "romanization": "Kin-tàn",
    "en": "Today",
    "audio": "",
    "category": "时间与数字"
  },
  {
    "id": "time_02",
    "zh": "明天",
    "hanji": "明日",
    "romanization": "Bêng-ji̍t",
    "en": "Tomorrow",
    "audio": "",
    "category": "时间与数字"
  },
  {
    "id": "time_03",
    "zh": "昨天",
    "hanji": "昨日",
    "romanization": "Cha̍k-ji̍t",
    "en": "Yesterday",
    "audio": "",
    "category": "时间与数字"
  },
  {
    "id": "time_04",
    "zh": "现在",
    "hanji": "這馬",
    "romanization": "Tsit-má",
    "en": "Now",
    "audio": "",
    "category": "时间与数字"
  },
  {
    "id": "time_05",
    "zh": "等会儿",
    "hanji": "等咧",
    "romanization": "Tán-leh",
    "en": "Later",
    "audio": "",
    "category": "时间与数字"
  },
  {
    "id": "time_06",
    "zh": "几点钟",
    "hanji": "幾點鐘",
    "romanization": "Kuí tiám tsing",
    "en": "What time is it",
    "audio": "",
    "category": "时间与数字"
  },
  {
    "id": "time_07",
    "zh": "小时",
    "hanji": "點鐘",
    "romanization": "Tiám-tsing",
    "en": "Hour",
    "audio": "",
    "category": "时间与数字"
  },
  {
    "id": "time_08",
    "zh": "分钟",
    "hanji": "分鐘",
    "romanization": "Hun-tsing",
    "en": "Minute",
    "audio": "",
    "category": "时间与数字"
  },
  {
    "id": "time_09",
    "zh": "秒",
    "hanji": "秒鐘",
    "romanization": "Biáu-tsing",
    "en": "Second",
    "audio": "",
    "category": "时间与数字"
  },
  {
    "id": "time_10",
    "zh": "星期",
    "hanji": "禮拜",
    "romanization": "Lé-pài",
    "en": "Week",
    "audio": "",
    "category": "时间与数字"
  },
  {
    "id": "time_11",
    "zh": "月份",
    "hanji": "月份",
    "romanization": "Goe̍h-hūn",
    "en": "Month",
    "audio": "",
    "category": "时间与数字"
  },
  {
    "id": "time_12",
    "zh": "年",
    "hanji": "年",
    "romanization": "Nî",
    "en": "Year",
    "audio": "",
    "category": "时间与数字"
  },
  {
    "id": "time_13",
    "zh": "多少钱",
    "hanji": "偌濟錢",
    "romanization": "Guā-tsē tsîⁿ",
    "en": "How much",
    "audio": "",
    "category": "时间与数字"
  },
  {
    "id": "time_14",
    "zh": "便宜一点",
    "hanji": "較賤一下",
    "romanization": "Khah chiān tsi̍t-ē",
    "en": "Cheaper please",
    "audio": "",
    "category": "时间与数字"
  },
  {
    "id": "time_15",
    "zh": "太贵了",
    "hanji": "太貴啊",
    "romanization": "Thài kùi--ah",
    "en": "Too expensive",
    "audio": "",
    "category": "时间与数字"
  },
  {
    "id": "time_16",
    "zh": "数量",
    "hanji": "數量",
    "romanization": "Sò͘-liōng",
    "en": "Quantity",
    "audio": "",
    "category": "时间与数字"
  },
  {
    "id": "time_17",
    "zh": "一个",
    "hanji": "一個",
    "romanization": "Tsi̍t ê",
    "en": "One (unit)",
    "audio": "",
    "category": "时间与数字"
  },
  {
    "id": "time_18",
    "zh": "两个",
    "hanji": "兩個",
    "romanization": "Nn̄g ê",
    "en": "Two (units)",
    "audio": "",
    "category": "时间与数字"
  },
  {
    "id": "time_19",
    "zh": "十",
    "hanji": "十",
    "romanization": "Tsa̍p",
    "en": "Ten",
    "audio": "",
    "category": "时间与数字"
  },
  {
    "id": "time_20",
    "zh": "一百",
    "hanji": "一百",
    "romanization": "Tsi̍t pah",
    "en": "One hundred",
    "audio": "",
    "category": "时间与数字"
  },
  {
    "id": "food_01",
    "zh": "吃饭",
    "hanji": "食飯",
    "romanization": "Chia̍h-pn̄g",
    "en": "Eat a meal",
    "audio": "",
    "category": "饮食与购物"
  },
  {
    "id": "food_02",
    "zh": "喝水",
    "hanji": "飲水",
    "romanization": "Ím-chúi",
    "en": "Drink water",
    "audio": "",
    "category": "饮食与购物"
  },
  {
    "id": "food_03",
    "zh": "好吃",
    "hanji": "好食",
    "romanization": "Hó-chia̍h",
    "en": "Tasty",
    "audio": "",
    "category": "饮食与购物"
  },
  {
    "id": "food_04",
    "zh": "不好吃",
    "hanji": "毋好食",
    "romanization": "M̄ hó-chia̍h",
    "en": "Not tasty",
    "audio": "",
    "category": "饮食与购物"
  },
  {
    "id": "food_05",
    "zh": "菜单",
    "hanji": "菜單",
    "romanization": "Chhài-tuann",
    "en": "Menu",
    "audio": "",
    "category": "饮食与购物"
  },
  {
    "id": "food_06",
    "zh": "买单",
    "hanji": "結帳",
    "romanization": "Kiat-tiōng",
    "en": "Pay the bill",
    "audio": "",
    "category": "饮食与购物"
  },
  {
    "id": "food_07",
    "zh": "打包",
    "hanji": "打包",
    "romanization": "Tá-pa",
    "en": "Takeaway",
    "audio": "",
    "category": "饮食与购物"
  },
  {
    "id": "food_08",
    "zh": "辣",
    "hanji": "辣",
    "romanization": "La̍h",
    "en": "Spicy",
    "audio": "",
    "category": "饮食与购物"
  },
  {
    "id": "food_09",
    "zh": "不辣",
    "hanji": "毋辣",
    "romanization": "M̄ la̍h",
    "en": "Not spicy",
    "audio": "",
    "category": "饮食与购物"
  },
  {
    "id": "food_10",
    "zh": "少放辣",
    "hanji": "辣較少",
    "romanization": "La̍h khah tsió",
    "en": "Less spicy",
    "audio": "",
    "category": "饮食与购物"
  },
  {
    "id": "food_11",
    "zh": "汤",
    "hanji": "湯",
    "romanization": "Thng",
    "en": "Soup",
    "audio": "",
    "category": "饮食与购物"
  },
  {
    "id": "food_12",
    "zh": "米饭",
    "hanji": "飯",
    "romanization": "Pn̄g",
    "en": "Rice",
    "audio": "",
    "category": "饮食与购物"
  },
  {
    "id": "food_13",
    "zh": "面",
    "hanji": "麵",
    "romanization": "Mī",
    "en": "Noodles",
    "audio": "",
    "category": "饮食与购物"
  },
  {
    "id": "food_14",
    "zh": "肉",
    "hanji": "肉",
    "romanization": "Bah",
    "en": "Meat",
    "audio": "",
    "category": "饮食与购物"
  },
  {
    "id": "food_15",
    "zh": "鱼",
    "hanji": "魚",
    "romanization": "Hî",
    "en": "Fish",
    "audio": "",
    "category": "饮食与购物"
  },
  {
    "id": "food_16",
    "zh": "蔬菜",
    "hanji": "菜",
    "romanization": "Chhài",
    "en": "Vegetables",
    "audio": "",
    "category": "饮食与购物"
  },
  {
    "id": "food_17",
    "zh": "便宜",
    "hanji": "賤",
    "romanization": "Chiān",
    "en": "Cheap",
    "audio": "",
    "category": "饮食与购物"
  },
  {
    "id": "food_18",
    "zh": "贵",
    "hanji": "貴",
    "romanization": "Kùi",
    "en": "Expensive",
    "audio": "",
    "category": "饮食与购物"
  },
  {
    "id": "food_19",
    "zh": "发票",
    "hanji": "發票",
    "romanization": "Hoat-phiàu",
    "en": "Receipt",
    "audio": "",
    "category": "饮食与购物"
  },
  {
    "id": "food_20",
    "zh": "不要袋子",
    "hanji": "毋使袋仔",
    "romanization": "M̄-sái tē-á",
    "en": "No bag please",
    "audio": "",
    "category": "饮食与购物"
  },
  {
    "id": "move_01",
    "zh": "车站",
    "hanji": "車站",
    "romanization": "Chhia-tsām",
    "en": "Station",
    "audio": "",
    "category": "交通与位置"
  },
  {
    "id": "move_02",
    "zh": "公交车",
    "hanji": "公車",
    "romanization": "Kong-chhia",
    "en": "Bus",
    "audio": "",
    "category": "交通与位置"
  },
  {
    "id": "move_03",
    "zh": "地铁",
    "hanji": "捷運",
    "romanization": "Tsia̍t-ūn",
    "en": "Metro",
    "audio": "",
    "category": "交通与位置"
  },
  {
    "id": "move_04",
    "zh": "出租车",
    "hanji": "計程車",
    "romanization": "Kè-thîng-chhia",
    "en": "Taxi",
    "audio": "",
    "category": "交通与位置"
  },
  {
    "id": "move_05",
    "zh": "机场",
    "hanji": "飛站",
    "romanization": "Hui-tsām",
    "en": "Airport",
    "audio": "",
    "category": "交通与位置"
  },
  {
    "id": "move_06",
    "zh": "火车站",
    "hanji": "火車站",
    "romanization": "Hué-chhia-tsām",
    "en": "Train station",
    "audio": "",
    "category": "交通与位置"
  },
  {
    "id": "move_07",
    "zh": "去这里",
    "hanji": "去遮",
    "romanization": "Khì tsia",
    "en": "Go here",
    "audio": "",
    "category": "交通与位置"
  },
  {
    "id": "move_08",
    "zh": "去那里",
    "hanji": "去彼",
    "romanization": "Khì hit",
    "en": "Go there",
    "audio": "",
    "category": "交通与位置"
  },
  {
    "id": "move_09",
    "zh": "怎么走",
    "hanji": "按怎行",
    "romanization": "Án-choáⁿ kiâⁿ",
    "en": "How to go",
    "audio": "",
    "category": "交通与位置"
  },
  {
    "id": "move_10",
    "zh": "左转",
    "hanji": "轉左",
    "romanization": "Tńg tsó",
    "en": "Turn left",
    "audio": "",
    "category": "交通与位置"
  },
  {
    "id": "move_11",
    "zh": "右转",
    "hanji": "轉右",
    "romanization": "Tńg iū",
    "en": "Turn right",
    "audio": "",
    "category": "交通与位置"
  },
  {
    "id": "move_12",
    "zh": "直走",
    "hanji": "直直行",
    "romanization": "Ti̍t-ti̍t kiâⁿ",
    "en": "Go straight",
    "audio": "",
    "category": "交通与位置"
  },
  {
    "id": "move_13",
    "zh": "停车",
    "hanji": "停車",
    "romanization": "Thîng-chhia",
    "en": "Stop (the car)",
    "audio": "",
    "category": "交通与位置"
  },
  {
    "id": "move_14",
    "zh": "下车",
    "hanji": "落車",
    "romanization": "Lo̍h-chhia",
    "en": "Get off",
    "audio": "",
    "category": "交通与位置"
  },
  {
    "id": "move_15",
    "zh": "上车",
    "hanji": "上車",
    "romanization": "Siōng-chhia",
    "en": "Get on",
    "audio": "",
    "category": "交通与位置"
  },
  {
    "id": "move_16",
    "zh": "到达",
    "hanji": "到著",
    "romanization": "Kàu-tio̍h",
    "en": "Arrive",
    "audio": "",
    "category": "交通与位置"
  },
  {
    "id": "move_17",
    "zh": "远",
    "hanji": "遠",
    "romanization": "Hn̄g",
    "en": "Far",
    "audio": "",
    "category": "交通与位置"
  },
  {
    "id": "move_18",
    "zh": "近",
    "hanji": "近",
    "romanization": "Kīn",
    "en": "Near",
    "audio": "",
    "category": "交通与位置"
  },
  {
    "id": "move_19",
    "zh": "左边",
    "hanji": "左爿",
    "romanization": "Tsó-pîng",
    "en": "Left side",
    "audio": "",
    "category": "交通与位置"
  },
  {
    "id": "move_20",
    "zh": "右边",
    "hanji": "右爿",
    "romanization": "Iū-pîng",
    "en": "Right side",
    "audio": "",
    "category": "交通与位置"
  },
  {
    "id": "help_01",
    "zh": "帮帮我",
    "hanji": "幫我",
    "romanization": "Pang guá",
    "en": "Help me",
    "audio": "",
    "category": "求助与紧急"
  },
  {
    "id": "help_02",
    "zh": "可以帮忙吗",
    "hanji": "通幫忙無",
    "romanization": "Thang pang-bâng bô",
    "en": "Can you help",
    "audio": "",
    "category": "求助与紧急"
  },
  {
    "id": "help_03",
    "zh": "报警",
    "hanji": "報警",
    "romanization": "Pò-kíng",
    "en": "Call the police",
    "audio": "",
    "category": "求助与紧急"
  },
  {
    "id": "help_04",
    "zh": "叫救护车",
    "hanji": "喚救護車",
    "romanization": "Hoàn kìù-hō͘-chhia",
    "en": "Call ambulance",
    "audio": "",
    "category": "求助与紧急"
  },
  {
    "id": "help_05",
    "zh": "医院",
    "hanji": "病院",
    "romanization": "Pēⁿ-īⁿ",
    "en": "Hospital",
    "audio": "",
    "category": "求助与紧急"
  },
  {
    "id": "help_06",
    "zh": "药店",
    "hanji": "藥局",
    "romanization": "Io̍h-kio̍k",
    "en": "Pharmacy",
    "audio": "",
    "category": "求助与紧急"
  },
  {
    "id": "help_07",
    "zh": "危险",
    "hanji": "危險",
    "romanization": "Hûi-hiám",
    "en": "Danger",
    "audio": "",
    "category": "求助与紧急"
  },
  {
    "id": "help_08",
    "zh": "迷路了",
    "hanji": "行失路",
    "romanization": "Kiâⁿ sit-lō͘",
    "en": "Lost",
    "audio": "",
    "category": "求助与紧急"
  },
  {
    "id": "help_09",
    "zh": "护照",
    "hanji": "護照",
    "romanization": "Hō͘-chiàu",
    "en": "Passport",
    "audio": "",
    "category": "求助与紧急"
  },
  {
    "id": "help_10",
    "zh": "钱包",
    "hanji": "錢包",
    "romanization": "Tsîⁿ-pau",
    "en": "Wallet",
    "audio": "",
    "category": "求助与紧急"
  },
  {
    "id": "help_11",
    "zh": "手机",
    "hanji": "手機",
    "romanization": "Siú-ki",
    "en": "Mobile phone",
    "audio": "",
    "category": "求助与紧急"
  },
  {
    "id": "help_12",
    "zh": "被偷了",
    "hanji": "予人偷去",
    "romanization": "Hō͘ lâng thau--khì",
    "en": "Stolen",
    "audio": "",
    "category": "求助与紧急"
  },
  {
    "id": "help_13",
    "zh": "受伤",
    "hanji": "受傷",
    "romanization": "Siū-siong",
    "en": "Injured",
    "audio": "",
    "category": "求助与紧急"
  },
  {
    "id": "help_14",
    "zh": "火",
    "hanji": "火",
    "romanization": "Hué",
    "en": "Fire",
    "audio": "",
    "category": "求助与紧急"
  },
  {
    "id": "help_15",
    "zh": "水灾",
    "hanji": "水災",
    "romanization": "Chúi-chai",
    "en": "Flood",
    "audio": "",
    "category": "求助与紧急"
  },
  {
    "id": "help_16",
    "zh": "地震",
    "hanji": "地動",
    "romanization": "Tē-tāng",
    "en": "Earthquake",
    "audio": "",
    "category": "求助与紧急"
  },
  {
    "id": "help_17",
    "zh": "请快一点",
    "hanji": "請較緊",
    "romanization": "Chhiáⁿ khah kín",
    "en": "Please hurry",
    "audio": "",
    "category": "求助与紧急"
  },
  {
    "id": "help_18",
    "zh": "我需要医生",
    "hanji": "我需要醫生",
    "romanization": "Guá su-iàu i-sing",
    "en": "I need a doctor",
    "audio": "",
    "category": "求助与紧急"
  },
  {
    "id": "help_19",
    "zh": "这在哪里",
    "hanji": "這佇佗位",
    "romanization": "Tsit tī tó-uī",
    "en": "Where is this",
    "audio": "",
    "category": "求助与紧急"
  },
  {
    "id": "help_20",
    "zh": "联系家人",
    "hanji": "連絡家己人",
    "romanization": "Liân-lo̍k ka-kī lâng",
    "en": "Contact family",
    "audio": "",
    "category": "求助与紧急"
  },
  {
    "id": "wea_01",
    "zh": "天气",
    "hanji": "天氣",
    "romanization": "Thian-khì",
    "en": "Weather",
    "audio": "",
    "category": "天气与环境"
  },
  {
    "id": "wea_02",
    "zh": "热",
    "hanji": "熱",
    "romanization": "Jo̍a",
    "en": "Hot",
    "audio": "",
    "category": "天气与环境"
  },
  {
    "id": "wea_03",
    "zh": "冷",
    "hanji": "冷",
    "romanization": "Líng",
    "en": "Cold",
    "audio": "",
    "category": "天气与环境"
  },
  {
    "id": "wea_04",
    "zh": "下雨",
    "hanji": "落雨",
    "romanization": "Lo̍h-hō͘",
    "en": "Raining",
    "audio": "",
    "category": "天气与环境"
  },
  {
    "id": "wea_05",
    "zh": "刮风",
    "hanji": "起風",
    "romanization": "Khí-hong",
    "en": "Windy",
    "audio": "",
    "category": "天气与环境"
  },
  {
    "id": "wea_06",
    "zh": "晴天",
    "hanji": "好天",
    "romanization": "Hó-thian",
    "en": "Sunny",
    "audio": "",
    "category": "天气与环境"
  },
  {
    "id": "wea_07",
    "zh": "阴天",
    "hanji": "陰天",
    "romanization": "Im-thian",
    "en": "Cloudy",
    "audio": "",
    "category": "天气与环境"
  },
  {
    "id": "wea_08",
    "zh": "下雪",
    "hanji": "落雪",
    "romanization": "Lo̍h-seh",
    "en": "Snowing",
    "audio": "",
    "category": "天气与环境"
  },
  {
    "id": "wea_09",
    "zh": "湿",
    "hanji": "潮溼",
    "romanization": "Tiâu-sip",
    "en": "Humid",
    "audio": "",
    "category": "天气与环境"
  },
  {
    "id": "wea_10",
    "zh": "干",
    "hanji": "乾",
    "romanization": "Ta",
    "en": "Dry",
    "audio": "",
    "category": "天气与环境"
  },
  {
    "id": "wea_11",
    "zh": "空气",
    "hanji": "空氣",
    "romanization": "Khong-khì",
    "en": "Air",
    "audio": "",
    "category": "天气与环境"
  },
  {
    "id": "wea_12",
    "zh": "天气预报",
    "hanji": "天氣預報",
    "romanization": "Thian-khì ī-hò",
    "en": "Forecast",
    "audio": "",
    "category": "天气与环境"
  },
  {
    "id": "wea_13",
    "zh": "气温",
    "hanji": "氣溫",
    "romanization": "Khì-un",
    "en": "Temperature",
    "audio": "",
    "category": "天气与环境"
  },
  {
    "id": "wea_14",
    "zh": "凉快",
    "hanji": "涼快",
    "romanization": "Liâng-khòai",
    "en": "Cool",
    "audio": "",
    "category": "天气与环境"
  },
  {
    "id": "wea_15",
    "zh": "闷热",
    "hanji": "悶熱",
    "romanization": "Būn-jo̍a",
    "en": "Muggy",
    "audio": "",
    "category": "天气与环境"
  },
  {
    "id": "wea_16",
    "zh": "彩虹",
    "hanji": "彩虹",
    "romanization": "Chhái-hâng",
    "en": "Rainbow",
    "audio": "",
    "category": "天气与环境"
  },
  {
    "id": "wea_17",
    "zh": "台风",
    "hanji": "風颱",
    "romanization": "Hong-thai",
    "en": "Typhoon",
    "audio": "",
    "category": "天气与环境"
  },
  {
    "id": "wea_18",
    "zh": "雾",
    "hanji": "霧",
    "romanization": "Bū",
    "en": "Fog",
    "audio": "",
    "category": "天气与环境"
  },
  {
    "id": "wea_19",
    "zh": "紫外线",
    "hanji": "紫外線",
    "romanization": "Tsí-gōa-siān",
    "en": "UV index",
    "audio": "",
    "category": "天气与环境"
  },
  {
    "id": "wea_20",
    "zh": "空气质量",
    "hanji": "空氣品質",
    "romanization": "Khang-khì pîn-chit",
    "en": "Air quality",
    "audio": "",
    "category": "天气与环境"
  },
  {
    "id": "fam_01",
    "zh": "爸爸",
    "hanji": "老爸",
    "romanization": "Lāu-pē",
    "en": "Father",
    "audio": "",
    "category": "家庭与人际"
  },
  {
    "id": "fam_02",
    "zh": "妈妈",
    "hanji": "老母",
    "romanization": "Lāu-bú",
    "en": "Mother",
    "audio": "",
    "category": "家庭与人际"
  },
  {
    "id": "fam_03",
    "zh": "爷爷",
    "hanji": "阿公",
    "romanization": "A-kong",
    "en": "Grandfather",
    "audio": "",
    "category": "家庭与人际"
  },
  {
    "id": "fam_04",
    "zh": "奶奶",
    "hanji": "阿嬷",
    "romanization": "A-má",
    "en": "Grandmother",
    "audio": "",
    "category": "家庭与人际"
  },
  {
    "id": "fam_05",
    "zh": "儿子",
    "hanji": "查某囝/查甫囝",
    "romanization": "Cha-bó͘-kiáⁿ/Cha-hū-kiáⁿ",
    "en": "Son/child",
    "audio": "",
    "category": "家庭与人际"
  },
  {
    "id": "fam_06",
    "zh": "女儿",
    "hanji": "查某囝",
    "romanization": "Cha-bó͘-kiáⁿ",
    "en": "Daughter",
    "audio": "",
    "category": "家庭与人际"
  },
  {
    "id": "fam_07",
    "zh": "兄弟",
    "hanji": "兄弟",
    "romanization": "Hiann-tī",
    "en": "Brothers",
    "audio": "",
    "category": "家庭与人际"
  },
  {
    "id": "fam_08",
    "zh": "姐妹",
    "hanji": "姊妹",
    "romanization": "Tsí-bē",
    "en": "Sisters",
    "audio": "",
    "category": "家庭与人际"
  },
  {
    "id": "fam_09",
    "zh": "家人",
    "hanji": "家己人",
    "romanization": "Ka-kī lâng",
    "en": "Family",
    "audio": "",
    "category": "家庭与人际"
  },
  {
    "id": "fam_10",
    "zh": "朋友",
    "hanji": "朋友",
    "romanization": "Pîng-iú",
    "en": "Friend",
    "audio": "",
    "category": "家庭与人际"
  },
  {
    "id": "fam_11",
    "zh": "同事",
    "hanji": "同事",
    "romanization": "Tông-sū",
    "en": "Colleague",
    "audio": "",
    "category": "家庭与人际"
  },
  {
    "id": "fam_12",
    "zh": "邻居",
    "hanji": "倚邻",
    "romanization": "Uá-lîn",
    "en": "Neighbor",
    "audio": "",
    "category": "家庭与人际"
  },
  {
    "id": "fam_13",
    "zh": "老师",
    "hanji": "先生/老師",
    "romanization": "Sian-sinn/Ló͘-su",
    "en": "Teacher",
    "audio": "",
    "category": "家庭与人际"
  },
  {
    "id": "fam_14",
    "zh": "学生",
    "hanji": "學生",
    "romanization": "Ha̍k-sing",
    "en": "Student",
    "audio": "",
    "category": "家庭与人际"
  },
  {
    "id": "fam_15",
    "zh": "丈夫",
    "hanji": "尪婿",
    "romanization": "Ang-sài",
    "en": "Husband",
    "audio": "",
    "category": "家庭与人际"
  },
  {
    "id": "fam_16",
    "zh": "妻子",
    "hanji": "某",
    "romanization": "Bó͘",
    "en": "Wife",
    "audio": "",
    "category": "家庭与人际"
  },
  {
    "id": "fam_17",
    "zh": "男朋友",
    "hanji": "查甫朋友",
    "romanization": "Cha-hū pîng-iú",
    "en": "Boyfriend",
    "audio": "",
    "category": "家庭与人际"
  },
  {
    "id": "fam_18",
    "zh": "女朋友",
    "hanji": "查某朋友",
    "romanization": "Cha-bó͘ pîng-iú",
    "en": "Girlfriend",
    "audio": "",
    "category": "家庭与人际"
  },
  {
    "id": "fam_19",
    "zh": "孩子",
    "hanji": "囝",
    "romanization": "Kiáⁿ",
    "en": "Child",
    "audio": "",
    "category": "家庭与人际"
  },
  {
    "id": "fam_20",
    "zh": "婴儿",
    "hanji": "細漢囝",
    "romanization": "Sè-hàn kiáⁿ",
    "en": "Baby",
    "audio": "",
    "category": "家庭与人际"
  },
  {
    "id": "verb_01",
    "zh": "看",
    "hanji": "看",
    "romanization": "Khòaⁿ",
    "en": "Look",
    "audio": "",
    "category": "常用动词与形容词"
  },
  {
    "id": "verb_02",
    "zh": "听",
    "hanji": "聽",
    "romanization": "Thiann",
    "en": "Listen",
    "audio": "",
    "category": "常用动词与形容词"
  },
  {
    "id": "verb_03",
    "zh": "说",
    "hanji": "講",
    "romanization": "Kóng",
    "en": "Speak",
    "audio": "",
    "category": "常用动词与形容词"
  },
  {
    "id": "verb_04",
    "zh": "读",
    "hanji": "讀",
    "romanization": "Tha̍k",
    "en": "Read",
    "audio": "",
    "category": "常用动词与形容词"
  },
  {
    "id": "verb_05",
    "zh": "写",
    "hanji": "寫",
    "romanization": "Siá",
    "en": "Write",
    "audio": "",
    "category": "常用动词与形容词"
  },
  {
    "id": "verb_06",
    "zh": "走",
    "hanji": "行",
    "romanization": "Kiâⁿ",
    "en": "Walk",
    "audio": "",
    "category": "常用动词与形容词"
  },
  {
    "id": "verb_07",
    "zh": "跑",
    "hanji": "走",
    "romanization": "Tsáu",
    "en": "Run",
    "audio": "",
    "category": "常用动词与形容词"
  },
  {
    "id": "verb_08",
    "zh": "坐",
    "hanji": "坐",
    "romanization": "Chē",
    "en": "Sit",
    "audio": "",
    "category": "常用动词与形容词"
  },
  {
    "id": "verb_09",
    "zh": "站",
    "hanji": "站",
    "romanization": "Chiām",
    "en": "Stand",
    "audio": "",
    "category": "常用动词与形容词"
  },
  {
    "id": "verb_10",
    "zh": "来",
    "hanji": "來",
    "romanization": "Lâi",
    "en": "Come",
    "audio": "",
    "category": "常用动词与形容词"
  },
  {
    "id": "verb_11",
    "zh": "去",
    "hanji": "去",
    "romanization": "Khì",
    "en": "Go",
    "audio": "",
    "category": "常用动词与形容词"
  },
  {
    "id": "verb_12",
    "zh": "喜欢",
    "hanji": "喜歡",
    "romanization": "Hí-huan",
    "en": "Like",
    "audio": "",
    "category": "常用动词与形容词"
  },
  {
    "id": "verb_13",
    "zh": "讨厌",
    "hanji": "討厭",
    "romanization": "Thó-ìam",
    "en": "Dislike",
    "audio": "",
    "category": "常用动词与形容词"
  },
  {
    "id": "verb_14",
    "zh": "想要",
    "hanji": "想欲",
    "romanization": "Siūnn-beh",
    "en": "Want",
    "audio": "",
    "category": "常用动词与形容词"
  },
  {
    "id": "verb_15",
    "zh": "需要",
    "hanji": "需要",
    "romanization": "Su-iàu",
    "en": "Need",
    "audio": "",
    "category": "常用动词与形容词"
  },
  {
    "id": "verb_16",
    "zh": "觉得",
    "hanji": "感覺",
    "romanization": "Kám-kak",
    "en": "Feel/think",
    "audio": "",
    "category": "常用动词与形容词"
  },
  {
    "id": "verb_17",
    "zh": "知道",
    "hanji": "知影",
    "romanization": "Chai-iánn",
    "en": "Know",
    "audio": "",
    "category": "常用动词与形容词"
  },
  {
    "id": "verb_18",
    "zh": "记住",
    "hanji": "記牢",
    "romanization": "Kì-lâu",
    "en": "Remember",
    "audio": "",
    "category": "常用动词与形容词"
  },
  {
    "id": "verb_19",
    "zh": "忘记",
    "hanji": "忘記",
    "romanization": "Bōng-kì",
    "en": "Forget",
    "audio": "",
    "category": "常用动词与形容词"
  },
  {
    "id": "verb_20",
    "zh": "试试",
    "hanji": "試看覓",
    "romanization": "Chhì khòaⁿ-māi",
    "en": "Try",
    "audio": "",
    "category": "常用动词与形容词"
  },
  {
    "id": "pat_01",
    "zh": "你好吗？",
    "hanji": "汝好無？",
    "romanization": "Lú hó bô?",
    "en": "How are you?",
    "audio": "",
    "category": "常见句型"
  },
  {
    "id": "pat_02",
    "zh": "你叫什么名字？",
    "hanji": "汝叫啥物名？",
    "romanization": "Lú kiò siáⁿ-mih miâ?",
    "en": "What is your name?",
    "audio": "",
    "category": "常见句型"
  },
  {
    "id": "pat_03",
    "zh": "我叫…",
    "hanji": "阮叫…",
    "romanization": "Guán kiò ...",
    "en": "My name is ...",
    "audio": "",
    "category": "常见句型"
  },
  {
    "id": "pat_04",
    "zh": "你来自哪里？",
    "hanji": "汝對佗位來？",
    "romanization": "Lú tuì tó-uī lâi?",
    "en": "Where are you from?",
    "audio": "",
    "category": "常见句型"
  },
  {
    "id": "pat_05",
    "zh": "我来自…",
    "hanji": "阮對…來",
    "romanization": "Guán tuì ... lâi",
    "en": "I am from ...",
    "audio": "",
    "category": "常见句型"
  },
  {
    "id": "pat_06",
    "zh": "你会说闽南语吗？",
    "hanji": "汝會講閩南語無？",
    "romanization": "Lú ē kóng Bân-lâm-gú bô?",
    "en": "Do you speak Hokkien?",
    "audio": "",
    "category": "常见句型"
  },
  {
    "id": "pat_07",
    "zh": "会/不会",
    "hanji": "會/袂",
    "romanization": "Ē / bē",
    "en": "Can / cannot",
    "audio": "",
    "category": "常见句型"
  },
  {
    "id": "pat_08",
    "zh": "请给我…",
    "hanji": "請予阮…",
    "romanization": "Chhiáⁿ hō͘ guán ...",
    "en": "Please give me ...",
    "audio": "",
    "category": "常见句型"
  },
  {
    "id": "pat_09",
    "zh": "多少钱？",
    "hanji": "偌濟錢？",
    "romanization": "Guā-tsē tsîⁿ?",
    "en": "How much?",
    "audio": "",
    "category": "常见句型"
  },
  {
    "id": "pat_10",
    "zh": "太贵了！",
    "hanji": "真貴啊！",
    "romanization": "Tsian kùi--ah!",
    "en": "Too expensive!",
    "audio": "",
    "category": "常见句型"
  },
  {
    "id": "pat_11",
    "zh": "便宜一点",
    "hanji": "較賤一下",
    "romanization": "Khah chiān tsi̍t-ē",
    "en": "Cheaper, please",
    "audio": "",
    "category": "常见句型"
  },
  {
    "id": "pat_12",
    "zh": "哪里有…？",
    "hanji": "佗位有…？",
    "romanization": "Tó-uī ū ...?",
    "en": "Where can I find ...?",
    "audio": "",
    "category": "常见句型"
  },
  {
    "id": "pat_13",
    "zh": "可以试穿吗？",
    "hanji": "通試看無？",
    "romanization": "Thang chhì-khòaⁿ bô?",
    "en": "Can I try it on?",
    "audio": "",
    "category": "常见句型"
  },
  {
    "id": "pat_14",
    "zh": "我想要这个",
    "hanji": "阮欲這个",
    "romanization": "Guán beh tsit-ê",
    "en": "I want this",
    "audio": "",
    "category": "常见句型"
  },
  {
    "id": "pat_15",
    "zh": "我不要",
    "hanji": "阮毋欲",
    "romanization": "Guán m̄-beh",
    "en": "I don't want",
    "audio": "",
    "category": "常见句型"
  },
  {
    "id": "pat_16",
    "zh": "请开收据",
    "hanji": "請開收據",
    "romanization": "Chhiáⁿ khui siu-kì",
    "en": "Please issue a receipt",
    "audio": "",
    "category": "常见句型"
  },
  {
    "id": "pat_17",
    "zh": "请慢用",
    "hanji": "慢慢食",
    "romanization": "Bān-bān chia̍h",
    "en": "Enjoy your meal",
    "audio": "",
    "category": "常见句型"
  },
  {
    "id": "pat_18",
    "zh": "一路平安",
    "hanji": "一路平安",
    "romanization": "It-lō͘ pîng-an",
    "en": "Have a safe trip",
    "audio": "",
    "category": "常见句型"
  },
  {
    "id": "pat_19",
    "zh": "祝你好运",
    "hanji": "祝汝好運",
    "romanization": "Chiok lú hó-ūn",
    "en": "Good luck",
    "audio": "",
    "category": "常见句型"
  },
  {
    "id": "pat_20",
    "zh": "再见",
    "hanji": "再會",
    "romanization": "Chài-ē",
    "en": "Goodbye",
    "audio": "",
    "category": "常见句型"
  }
];

const STORAGE_KEY = "minnan_qz_all_v5";

function loadProgress() {
  try { const raw=localStorage.getItem(STORAGE_KEY); return raw?JSON.parse(raw):{}; } catch { return {}; }
}
function saveProgress(p) { localStorage.setItem(STORAGE_KEY, JSON.stringify(p)); }
function nextDueDate(lastDate, intervalDays) { const d=new Date(lastDate||Date.now()); d.setDate(d.getDate()+intervalDays); return d.toISOString(); }
function updateSR(progress,id,isGood) {
  const item=progress[id]||{interval:0,last:null,due:null,seen:0};
  item.seen+=1;
  if(isGood) { const n=item.interval===0?1:Math.ceil(item.interval*1.8); item.interval=Math.min(n,30);}
  else { item.interval=0; }
  item.last=new Date().toISOString(); item.due=nextDueDate(item.last,item.interval); progress[id]=item; saveProgress(progress); return progress;
}
function pickNext(progress,filterCat=null) {
  const pool = filterCat ? PHRASES.filter(p=>p.category===filterCat) : PHRASES.slice();
  const now=new Date(); const due=[]; const rest=[];
  for(const ph of pool) { const st=progress[ph.id];
    if(!st||!st.due) rest.push({ph,score:0,seen:st?.seen||0});
    else { const d=new Date(st.due); if(d<=now) due.push({ph,score:-d.getTime(),seen:st.seen}); else rest.push({ph,score:d.getTime(),seen:st.seen}); }
  }
  if(due.length) { due.sort((a,b)=>a.score-b.score); return due[0].ph; }
  rest.sort((a,b)=>(a.seen-b.seen)||(a.score-b.score)); return rest[0]?.ph || pool[0];
}

// UI
const tabs=document.querySelectorAll(".tab");
const panes={ study:document.getElementById("study"), phrases:document.getElementById("phrases"), settings:document.getElementById("settings") };
tabs.forEach(t=>t.addEventListener("click",()=>{ tabs.forEach(x=>x.classList.remove("active")); t.classList.add("active"); Object.values(panes).forEach(p=>p.classList.add("hidden")); panes[t.dataset.tab].classList.remove("hidden"); if(t.dataset.tab==="phrases") renderList(); }));

const elZh=document.getElementById("card-zh"), elEn=document.getElementById("card-en"), elHan=document.getElementById("card-hanji"),
      elRom=document.getElementById("card-rom"), elCat=document.getElementById("card-cat"), elHidden=document.getElementById("mn-hidden"),
      btnReveal=document.getElementById("btn-reveal"), btnGood=document.getElementById("btn-good"), btnAgain=document.getElementById("btn-again"),
      btnAudio=document.getElementById("btn-audio"), elProgress=document.getElementById("progress"),
      selCat=document.getElementById("categoryFilter"), btnRandom=document.getElementById("btn-random");

let progress=loadProgress(); let current=null; let currentCat=null;

function initCategorySelects(){
  const opts=['全部'].concat(CATEGORIES);
  selCat.innerHTML=opts.map(x=>`<option value="${x}">${x}</option>`).join('');
  const listFilter=document.getElementById("listFilter"); listFilter.innerHTML=opts.map(x=>`<option value="${x}">${x}</option>`).join('');
}

function beep(){
  try{ const ctx=new(AudioContext||webkitAudioContext)(); const o=ctx.createOscillator(), g=ctx.createGain(); o.connect(g); g.connect(ctx.destination);
    o.type="sine"; o.frequency.value=660; g.gain.setValueAtTime(0.0001, ctx.currentTime); g.gain.exponentialRampToValueAtTime(0.2, ctx.currentTime+0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime+0.5); o.start(); o.stop(ctx.currentTime+0.5); }catch(e){}
}
function playAudio(ph){ if(ph.audio) new Audio(ph.audio).play().catch(beep); else beep(); }

function renderCard(ph){
  current=ph; elZh.textContent=ph.zh; elEn.textContent=ph.en||""; elHan.textContent=ph.hanji||"（待补充汉字）";
  elRom.textContent=ph.romanization||"（待补充罗马字）"; elCat.textContent=ph.category||""; elHidden.classList.add("hidden");
  elProgress.textContent=fmtProgress(ph.id);
}
function fmtProgress(id){ const st=progress[id]; if(!st) return "新卡片 · 点击「显示闽南语」开始学习"; const d=st.due?new Date(st.due):null; return `已看 ${st.seen} 次 · 间隔 ${st.interval} 天 · 下次复习：${d?d.toLocaleString():"现在"}`; }
btnReveal.addEventListener("click",()=>elHidden.classList.remove("hidden"));
btnGood.addEventListener("click",()=>{ progress=updateSR(progress,current.id,true); renderCard(pickNext(progress,currentCat)); });
btnAgain.addEventListener("click",()=>{ progress=updateSR(progress,current.id,false); renderCard(current); });
btnAudio.addEventListener("click",()=>playAudio(current));
selCat.addEventListener("change",()=>{ currentCat = selCat.value==='全部'?null:selCat.value; renderCard(pickNext(progress,currentCat)); });
btnRandom.addEventListener("click",()=>{ const pool=currentCat?PHRASES.filter(p=>p.category===currentCat):PHRASES; renderCard(pool[Math.floor(Math.random()*pool.length)]); });

function renderList(){
  const el=document.getElementById("list"); const filter=document.getElementById("listFilter").value;
  const q=(document.getElementById("searchInput").value||"").trim().toLowerCase();
  const pool=PHRASES.filter(p=>filter==='全部'||p.category===filter);
  const filtered=pool.filter(p=>!q||[p.zh,p.hanji,p.romanization,p.en].some(x=>(x||'').toLowerCase().includes(q)));
  el.innerHTML="";
  for(const ph of filtered){
    const div=document.createElement("div"); div.className="item";
    div.innerHTML=`
      <div style="font-weight:700; font-size:18px;">${ph.zh} <span class="pill">${ph.category||""}</span></div>
      <div class="muted">${ph.en||""}</div>
      <div style="margin-top:6px;">${ph.hanji||"—"} · ${ph.romanization||"—"}</div>
      <div class="btns" style="margin-top:8px;">
        <button class="secondary" data-jump="${ph.id}">学习这条</button>
        <button class="secondary" data-play="${ph.id}">播放</button>
      </div>`;
    el.appendChild(div);
  }
  el.querySelectorAll("button[data-jump]").forEach(btn=>btn.addEventListener("click",()=>{ const id=btn.getAttribute("data-jump"); const ph=PHRASES.find(x=>x.id===id); document.querySelector('.tab[data-tab="study"]').click(); renderCard(ph); window.scrollTo({ top:0, behavior:'smooth' }); }));
  el.querySelectorAll("button[data-play]").forEach(btn=>btn.addEventListener("click",()=>{ const id=btn.getAttribute("data-play"); const ph=PHRASES.find(x=>x.id===id); playAudio(ph); }));
}

// CSV import for audio
const csvFile=document.getElementById('csvFile');
csvFile.addEventListener('change', async (e)=>{
  const file=e.target.files[0]; if(!file) return;
  const text=await file.text();
  const rows=text.split(/\r?\n/).map(l=>l.split(','));
  const header=rows.shift().map(h=>h.trim());
  const idx={ id:header.indexOf('id'), audio:header.indexOf('audio_url') };
  if(idx.id===-1||idx.audio===-1) return alert('CSV 缺少 id 或 audio_url 列');
  let count=0;
  for(const r of rows){ if(!r.length) continue; const id=r[idx.id]; const url=r[idx.audio]; if(!id) continue;
    const ph=PHRASES.find(x=>x.id===(id||'').trim()); if(ph && url){ ph.audio=(url||'').trim(); count++; }
  }
  alert('已写入音频链接：'+count+' 条');
});

initCategorySelects();
renderCard(pickNext(progress));
