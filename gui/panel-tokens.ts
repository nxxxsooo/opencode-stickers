// 表情面板的参数。插件直接复制到 gui/panel-tokens.ts 用；样稿 panel.html 也读这一份，改这里两边一起变
// color 全是宿主的主题变量，换主题、切深浅自动跟着变，不写死颜色

export const color = {
  panel: "surface-1", // 面板底色
  border: "border-weak", // 面板边框、底栏上面的分隔线
  hover: "surface-hover",
  press: "surface-press",
  focus: "border-focus",
  // 分组的小彩牌，像表情里的牌子；用主题的头像色，换主题跟着变
  group: { starred: "avatar-yellow", common: "avatar-yellow", decide: "avatar-green", ask: "avatar-blue", do: "avatar-orange", chat: "avatar-pink", folded: "avatar-cyan" },
  onGroup: "text-strong", // 浅色主题是墨字，深色主题是白字
  label: "text-base", // 表情名
  meaning: "text-base", // 底栏里的含义
  starOn: "status-warning",
  starOff: "icon-base", // 只在整理时出现
} as const

export const size = {
  columns: 8,
  cell: 72, // 一格的宽
  art: 56, // 表情图
  cellPad: 4,
  cellGap: 2, // 图和名字之间
  cellRadius: 8,
  row: 81, // 一行的高：上下内边距、图、间隔、名字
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
  star: 11, // 名字左边的星
  starGap: 3,
} as const

export const width = size.cell * size.columns + size.panelPad * 2 + size.borderWidth * 2

export const font = {
  label: { size: 11, lineHeight: 15 },
  heading: { size: 11, lineHeight: 15, weight: 700 },
  meaning: { size: 12, lineHeight: 16 },
} as const

export const text = {
  tabs: [["home", "常用"], ["ask", "提问"], ["do", "动手"], ["chat", "聊天"]],
  starred: "星标",
  common: "常用",
  groups: [["decide", "决定"], ["ask", "提问"], ["do", "动手"], ["chat", "聊天"], ["folded", "更多"]],
  add: "加星标",
  remove: "取消星标",
  organise: "整理星标",
  finish: "完成",
  organising: "点表情加或取消星标，不会发出",
  hint: "右键一个表情可以加星标",
} as const