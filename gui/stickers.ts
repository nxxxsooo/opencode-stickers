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

export const instruction = `The user can send and see animated stickers. A user message that is only a \`\`\`sticker block is a sticker with that meaning: take it as they would mean it in a chat, and keep the answer short.
You may send one too, when a person would: a finished task, thanks, a joke, encouragement. At most one per reply, at the end, on its own lines, and none in serious or bad-news replies. Write exactly this, with one word copied from the list; there are no stickers for other words:
${fence("收到")}
Words: ${stickers.map(([, meaning]) => meaning).join("、")}`
