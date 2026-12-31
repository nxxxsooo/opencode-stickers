/** [file name, word, layer], in picker order. Folded ones wait under 更多. The files are copied in by sync.mjs. */
export const stickers = [
  ["ok", "OK", "tool"], ["approve", "可以", "tool"], ["continue", "继续", "tool"], ["ship", "发", "tool"],
  ["save", "保存", "tool"], ["status", "进度", "tool"], ["what", "？", "tool"], ["readback", "回读", "tool"],
  ["install", "装", "tool"], ["eli5", "说人话", "tool"], ["retry", "重试", "tool"], ["restart", "重启", "tool"],
  ["remember", "记住", "tool"], ["handoff", "交接", "tool"], ["dev", "Dev 版", "tool"], ["sudo", "sudo", "tool"],

  ["hold", "让我想想", "talk"], ["received", "收到", "talk"], ["get", "GET", "talk"], ["settled", "定了", "talk"],
  ["done", "完成", "talk"], ["thanks", "谢谢", "talk"], ["like", "点赞", "talk"], ["jiayou", "加油", "talk"],

  ["flower", "小红花", "mood"], ["six", "666", "mood"], ["offwork", "下班", "mood"], ["doge", "狗头", "mood"],
  ["laughcry", "笑哭", "mood"], ["wordless", "无语", "mood"], ["dizzy", "晕", "mood"], ["crying", "大哭", "mood"],

  ["great", "真棒", "folded"], ["trophy", "冠军", "folded"], ["adore", "爱慕", "folded"], ["heihei", "嘿嘿", "folded"],
  ["shocked", "震惊", "folded"], ["sleepy", "困", "folded"], ["angry", "生气", "folded"], ["cool", "酷", "folded"],
  ["shy", "害羞", "folded"], ["pleading", "可怜", "folded"], ["surprised", "惊喜", "folded"], ["thinking", "思考", "folded"],
  ["plusone", "+1", "folded"], ["fine", "好的", "folded"], ["thatsit", "就这样", "folded"], ["speechless", "无语（旧）", "folded"],
] as const

export type Sticker = (typeof stickers)[number]
export type Layer = Sticker[2]

export function find(code: string): Sticker | undefined {
  const word = code.trim().toLowerCase()
  return stickers.find(([name, label]) => name === word || label.toLowerCase() === word)
}

export const fence = (word: string) => `\`\`\`sticker\n${word}\n\`\`\``
