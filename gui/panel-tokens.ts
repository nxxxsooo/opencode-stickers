// 表情面板和输入框提示的参数
// color 全是宿主的主题变量，换主题、切深浅自动跟着变，不写死颜色

export const color = {
  panel: "surface-1", // 面板底色
  border: "border-weak", // 面板边框、底栏上面的分隔线
  hover: "surface-hover",
  press: "surface-press",
  focus: "border-focus",
  // 分组的小彩牌，像表情里的牌子；用主题的头像色，换主题跟着变
  group: { common: "avatar-yellow", decide: "avatar-green", ask: "avatar-blue", do: "avatar-orange", chat: "avatar-pink", folded: "avatar-cyan" },
  onGroup: "text-strong", // 浅色主题是墨字，深色主题是白字
  name: "text-strong", // 底栏和提示里的表情名
  meaning: "text-base", // 底栏里的含义
  fixed: "status-warning", // 固定在常用里的小圆点
} as const

export const size = {
  columns: 8,
  cell: 72, // 一格的宽
  art: 64, // 表情图。名字不写在格子里：图上大多有字，指着时底栏会写
  cellPad: 4,
  cellRadius: 8,
  row: 72, // 一行的高：上下内边距、图
  panelPad: 8,
  panelRadius: 12,
  borderWidth: 1,
  scrollMax: 436, // 表情区的高。所有分组连成一条往下滑，底栏不滚，标签跟着滑到的地方变
  signInset: 13, // 和表情里的牌子左边对齐
  signTop: 6,
  signBottom: 2,
  signPadX: 7,
  signPadY: 1,
  signRadius: 5,
  signTilt: -2, // 度
  bar: 44, // 底栏高
  barPadX: 8,
  barGap: 12,
  nameGap: 8, // 底栏里名字和含义之间
  dot: 7, // 固定的小圆点
  dotInset: 5,
  nothingPad: 16,
  hintArt: 36, // 输入框上方的提示
  hintPad: 4,
  hintPadX: 9,
  hintGap: 6,
  hintRadius: 10,
} as const

export const width = size.cell * size.columns + size.panelPad * 2 + size.borderWidth * 2

export const font = {
  name: { size: 13, lineHeight: 16, weight: 600 },
  heading: { size: 11, lineHeight: 15, weight: 700 },
  meaning: { size: 12, lineHeight: 16 },
} as const

export const text = {
  tabs: [["home", "常用"], ["ask", "提问"], ["do", "动手"], ["chat", "聊天"]],
  common: "常用",
  groups: [["decide", "决定"], ["ask", "提问"], ["do", "动手"], ["chat", "聊天"], ["folded", "更多"]],
  pin: "固定在常用",
  unpin: "取消固定",
  fixed: "已固定",
  search: "搜名字、拼音或意思，回车发第一个",
  searchLabel: "搜索表情",
  nothing: "没有对得上的表情",
  hint: "拖动可以排「常用」",
  take: "发出提示的表情",
} as const
