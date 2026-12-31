/** [file name, meaning], in picker order. The files are copied in by sync.mjs. */
export const stickers = [
  ["received", "收到"], ["fine", "好的"], ["ok", "OK"], ["thatsit", "就这样"], ["done", "完成"], ["thanks", "谢谢"],
  ["like", "点赞"], ["great", "真棒"], ["jiayou", "加油"], ["six", "666"], ["flower", "小红花"], ["trophy", "冠军"],
  ["heihei", "嘿嘿"], ["offwork", "下班"], ["doge", "狗头"], ["laughcry", "笑哭"], ["adore", "爱慕"], ["cool", "酷"],
  ["shy", "害羞"], ["thinking", "思考"], ["shocked", "震惊"], ["sleepy", "困"], ["crying", "大哭"], ["angry", "生气"],
] as const

export type Sticker = (typeof stickers)[number]

export function find(code: string): Sticker | undefined {
  const word = code.trim().toLowerCase()
  return stickers.find(([name, meaning]) => name === word || meaning.toLowerCase() === word)
}

export const fence = (meaning: string) => `\`\`\`sticker\n${meaning}\n\`\`\``
