// All palettes, candy catalogue and backgrounds for 布丁甜心糖果袋工坊.

export const BAG_SOLID = [
  { id: 'custard', name: '奶黄布丁', c: '#FFEFA8' },
  { id: 'sakura', name: '樱花粉', c: '#FFD3DF' },
  { id: 'peach', name: '蜜桃乌龙', c: '#FFD9C4' },
  { id: 'mint', name: '薄荷苏打', c: '#C9F1DE' },
  { id: 'sky', name: '晴空蓝', c: '#CBE5FF' },
  { id: 'lavender', name: '薰衣草', c: '#E0D6FF' },
  { id: 'milk', name: '牛奶白', c: '#FFF8EE' },
  { id: 'matcha', name: '抹茶拿铁', c: '#DDEDC2' },
  { id: 'coral', name: '珊瑚果冻', c: '#FFCCC4' },
  { id: 'taro', name: '香芋奶昔', c: '#EAD1F3' },
  { id: 'lemon', name: '柠檬气泡', c: '#F9F5A8' },
  { id: 'glacier', name: '冰川薄荷', c: '#CFF3F4' },
];

export const BAG_GRAD = [
  { id: 'g-caramel', name: '焦糖布丁', a: '#FFF3B8', b: '#F5C98A' },
  { id: 'g-strawmilk', name: '草莓牛奶', a: '#FFC9DA', b: '#FFF6E6' },
  { id: 'g-dream', name: '晴空梦境', a: '#CFE6FF', b: '#F2D3FF' },
  { id: 'g-soda', name: '柠檬薄荷', a: '#CDF3DD', b: '#FBF5A6' },
  { id: 'g-sunset', name: '蜜桃晚霞', a: '#FFD2BF', b: '#E3D3FF' },
  { id: 'g-sakura', name: '樱花汽水', a: '#FFD6E4', b: '#CCEFF6' },
];

export const BOW = [
  { id: 'cream', name: '奶油黄', c: '#F5D77A' },
  { id: 'caramel', name: '焦糖棕', c: '#C07E3E' },
  { id: 'cherry', name: '樱桃红', c: '#E2445C' },
  { id: 'berry', name: '草莓粉', c: '#F59AB5' },
  { id: 'apricot', name: '杏橙', c: '#F5A073' },
  { id: 'mint', name: '薄荷绿', c: '#8ED9B8' },
  { id: 'sky', name: '天空蓝', c: '#8EC5F0' },
  { id: 'royal', name: '宝石蓝', c: '#4A6FD8' },
  { id: 'lilac', name: '丁香紫', c: '#B9A2EE' },
  { id: 'cocoa', name: '可可棕', c: '#6B3F25' },
  { id: 'champagne', name: '香槟金', c: '#D8B46A' },
  { id: 'pearl', name: '珍珠白', c: '#FFFBF2' },
];

const FRUIT = [
  ['strawberry', '草莓', '#FF4D63'], ['orange', '香橙', '#FF9A3C'], ['lemon', '柠檬', '#FFDA3D'],
  ['apple', '青苹果', '#7AD65A'], ['soda', '蓝莓', '#4D9EFF'], ['grape', '葡萄', '#A66BFF'],
  ['peach', '白桃', '#FF8FBF'], ['clear', '水晶白', '#EEF3FF'],
];

// kind → how the scene builds it.  r = collision radius
export const CANDY = [
  {
    id: 'straw', name: '冻干草莓', en: 'Freeze-dried', items: [
      { id: 'straw-dark', name: '巧克力草莓', mesh: 'StrawDark', r: 0.085 },
      { id: 'straw-matcha', name: '抹茶巧克力草莓', mesh: 'StrawMatcha', r: 0.085 },
      { id: 'straw-white', name: '白巧克力草莓', mesh: 'StrawWhite', r: 0.085 },
    ],
  },
  {
    id: 'bear', name: '小熊软糖', en: 'Gummy Bear',
    items: FRUIT.map(([k, n, c]) => ({ id: 'bear-' + k, name: n + '小熊', mesh: 'GummyBear', r: 0.085, color: c, look: 'gummy' })),
  },
  {
    id: 'wrap', name: '水果糖', en: 'Fruit Candy',
    items: FRUIT.map(([k, n, c]) => ({ id: 'wrap-' + k, name: n + '水果糖', mesh: 'Wrap', r: 0.09, color: c, look: 'wrap' })),
  },
  {
    id: 'boba', name: '爆爆珠', en: 'Popping Boba',
    items: [
      ['strawberry', '草莓', '#FF5A78'], ['mango', '芒果', '#FFB730'], ['apple', '青苹果', '#8BE05A'], ['curacao', '蓝柑', '#3FB7FF'],
      ['grape', '葡萄', '#9C6BFF'], ['lychee', '荔枝', '#FFE6EE'], ['peach', '蜜桃', '#FF9C9C'], ['passion', '百香果', '#FFD84A'],
    ].map(([k, n, c]) => ({ id: 'boba-' + k, name: n + '爆珠', mesh: 'Boba', r: 0.05, color: c, look: 'boba', pop: true })),
  },
  {
    id: 'marsh', name: '棉花糖', en: 'Marshmallow', items: [
      { id: 'marsh-white', name: '原味棉花糖', mesh: 'Marshmallow', r: 0.09, color: '#FFFFFF', color2: '#FFFFFF' },
      { id: 'marsh-pink', name: '草莓扭扭', mesh: 'Marshmallow', r: 0.09, color: '#FFFFFF', color2: '#FF9EBB' },
      { id: 'marsh-blue', name: '蓝莓扭扭', mesh: 'Marshmallow', r: 0.09, color: '#FFFFFF', color2: '#8EC8FF' },
      { id: 'marsh-yellow', name: '香蕉扭扭', mesh: 'Marshmallow', r: 0.09, color: '#FFFFFF', color2: '#FFE07A' },
      { id: 'marsh-mint', name: '薄荷扭扭', mesh: 'Marshmallow', r: 0.09, color: '#FFFFFF', color2: '#9BE7C4' },
    ].map((o) => ({ ...o, look: 'marsh' })),
  },
  {
    id: 'lolli', name: '棒棒糖', en: 'Lollipop', items: [
      { id: 'lolli-straw', name: '草莓螺旋', color: '#FF7FA6', color2: '#FFFFFF', color3: '#FF7FA6' },
      { id: 'lolli-rainbow', name: '彩虹螺旋', color: '#FF7F9E', color2: '#FFE07A', color3: '#7EC8FF' },
      { id: 'lolli-blue', name: '蓝莓螺旋', color: '#7EB8FF', color2: '#FFFFFF', color3: '#B79CFF' },
      { id: 'lolli-lemon', name: '柠檬螺旋', color: '#FFD84A', color2: '#FFFFFF', color3: '#FFA94A' },
      { id: 'lolli-matcha', name: '抹茶螺旋', color: '#9BD27A', color2: '#FFFDF0', color3: '#9BD27A' },
    ].map((o) => ({ ...o, mesh: 'Lolli', r: 0.15, look: 'lolli' })),
  },
  {
    id: 'choc', name: '巧克力', en: 'Chocolate', items: [
      { id: 'choc-heart-milk', name: '牛奶爱心', mesh: 'ChocHeart', r: 0.1, color: '#7A4325' },
      { id: 'choc-heart-ruby', name: '红宝石爱心', mesh: 'ChocHeart', r: 0.1, color: '#E77E9A' },
      { id: 'choc-bar-dark', name: '黑巧方块', mesh: 'ChocBar', r: 0.1, color: '#4A2616' },
      { id: 'choc-bar-white', name: '白巧方块', mesh: 'ChocBar', r: 0.1, color: '#FFF1D6' },
      { id: 'choc-truffle', name: '可可松露', mesh: 'ChocTruffle', r: 0.068, color: '#5A2F1A' },
      { id: 'choc-truffle-matcha', name: '抹茶松露', mesh: 'ChocTruffle', r: 0.068, color: '#8DB766' },
    ].map((o) => ({ ...o, look: 'choc' })),
  },
  {
    id: 'star', name: '星星装饰', en: 'Little Stars', items: [
      { id: 'star-gold', name: '金色星星', color: '#FFD15C', metal: 0.75 },
      { id: 'star-silver', name: '银色星星', color: '#E8EEF6', metal: 0.8 },
      { id: 'star-pink', name: '粉色星星', color: '#FFA6C9', metal: 0.3 },
      { id: 'star-blue', name: '蓝色星星', color: '#9CCBFF', metal: 0.3 },
      { id: 'star-lilac', name: '紫色星星', color: '#C9AEFF', metal: 0.3 },
      { id: 'star-holo', name: '镭射星星', color: '#FFFFFF', metal: 0.5, holo: true },
    ].map((o) => ({ ...o, mesh: 'Star', r: 0.07, look: 'star' })),
  },
  {
    id: 'glitter', name: '闪闪糖粉', en: 'Edible Glitter', items: [
      { id: 'glit-gold', name: '香槟金粉', colors: ['#FFE6A0', '#FFD15C', '#FFF6D8'] },
      { id: 'glit-silver', name: '月光银粉', colors: ['#FFFFFF', '#DDE6F2', '#C7D3E6'] },
      { id: 'glit-pink', name: '樱花粉钻', colors: ['#FFC2D8', '#FF8FB8', '#FFFFFF'] },
      { id: 'glit-rainbow', name: '彩虹糖粉', colors: ['#FF8FB8', '#FFE07A', '#8EE6B8', '#8EC5FF', '#C9A8FF'] },
      { id: 'glit-blue', name: '星河蓝粉', colors: ['#A8D8FF', '#7AB8FF', '#FFFFFF'] },
      { id: 'glit-pearl', name: '珠光白粉', colors: ['#FFFDF6', '#FFEFF6', '#EFF6FF'] },
    ].map((o) => ({ ...o, glitter: true })),
  },
];

// (plain loops: Object.fromEntries / flatMap are newer than the oldest WebView the mini-tool supports)
export const CANDY_BY_ID = {};
CANDY.forEach((g) => g.items.forEach((i) => { CANDY_BY_ID[i.id] = Object.assign({}, i, { group: g.id }); }));
// candy groups that wait for the follow gift (inside the Xiaohongshu container only)
export const LOCKED_GROUPS = ['star', 'glitter', 'boba', 'lolli'];

export const CARD_COLORS = [
  { id: 'white', name: '奶油白', c: '#FFFDF7', ink: '#7A5233', line: '#EBDDC4' },
  { id: 'pink', name: '樱花粉', c: '#FFE3EB', ink: '#A2445E', line: '#F7C3D2' },
  { id: 'yellow', name: '布丁黄', c: '#FFF2C2', ink: '#8A5A22', line: '#F2D98E' },
  { id: 'blue', name: '天空蓝', c: '#DDEEFF', ink: '#3A5F93', line: '#B9D6F5' },
  { id: 'green', name: '薄荷绿', c: '#DDF5E8', ink: '#3D7A5C', line: '#B7E6CC' },
  { id: 'purple', name: '薰衣草', c: '#EDE4FF', ink: '#6A4CA3', line: '#D3C4F7' },
  { id: 'kraft', name: '牛皮纸', c: '#E2C9A3', ink: '#5B3A1E', line: '#CDAF84' },
];

export const CARD_FONTS = [
  { id: 'Ma Shan Zheng', name: '毛笔行楷' },
  { id: 'Long Cang', name: '手写草书' },
  { id: 'ZCOOL KuaiLe', name: '可爱圆体' },
  { id: 'Zhi Mang Xing', name: '飘逸行书' },
  { id: 'Great Vibes', name: 'Script 花体' },
  { id: 'Dancing Script', name: 'Dancing 手写' },
];

export const BG = {
  dots: [
    { id: 'dot-custard', name: '奶黄波点', a: '#FFF6D6', b: '#FFE38A' },
    { id: 'dot-sakura', name: '樱花波点', a: '#FFEFF3', b: '#FFC2D3' },
    { id: 'dot-sky', name: '天空波点', a: '#EEF6FF', b: '#BFDcFF' },
    { id: 'dot-mint', name: '薄荷波点', a: '#EDFBF3', b: '#AEE8CA' },
    { id: 'dot-cocoa', name: '可可波点', a: '#8A5A3A', b: '#F6E2B8' },
    { id: 'dot-lilac', name: '丁香波点', a: '#F3EEFF', b: '#D2C2FF' },
  ],
  solid: [
    { id: 'solid-cream', name: '奶油', a: '#FFF7E3' },
    { id: 'solid-pink', name: '粉樱', a: '#FFE4EC' },
    { id: 'solid-sky', name: '浅蓝', a: '#E2F0FF' },
    { id: 'solid-mint', name: '薄荷', a: '#E1F6EA' },
    { id: 'solid-lilac', name: '淡紫', a: '#ECE5FF' },
    { id: 'solid-night', name: '夜幕', a: '#2B1D16' },
  ],
  grad: [
    { id: 'grad-pudding', name: '布丁暖光', a: '#FFF8DC', b: '#F4C27E' },
    { id: 'grad-candy', name: '糖果云', a: '#FFE1EC', b: '#D9E8FF' },
    { id: 'grad-soda', name: '汽水', a: '#E0FFF1', b: '#BFE3FF' },
    { id: 'grad-dusk', name: '暮光', a: '#FFD9C2', b: '#C9B6FF' },
    { id: 'grad-stage', name: '谢幕金光', a: '#5A3A1E', b: '#1A100B' },
    { id: 'grad-peach', name: '桃子乌龙', a: '#FFF0E6', b: '#FFC4B8' },
  ],
  stripe: [
    { id: 'st-custard', name: '奶黄条纹', a: '#FFF7DF', b: '#FFE9A8' },
    { id: 'st-pink', name: '草莓条纹', a: '#FFF3F6', b: '#FFD0DD' },
    { id: 'st-blue', name: '海军条纹', a: '#F2F8FF', b: '#C9E0FF' },
    { id: 'st-mint', name: '薄荷条纹', a: '#F1FBF5', b: '#C5EDD7' },
    { id: 'st-choco', name: '焦糖条纹', a: '#F8E8CF', b: '#E4BE8A' },
    { id: 'st-lilac', name: '香芋条纹', a: '#F6F1FF', b: '#DDD0FF' },
  ],
};
