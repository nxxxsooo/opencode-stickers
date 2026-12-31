import { fence, stickers, type Sticker } from "../gui/stickers.ts"

// Outside gui/: the app asks for approval again whenever a file there changes.
type Meant = Extract<Sticker, readonly [string, string, "tool" | "talk"]>[0]
export const meanings: Record<Meant, string> = {
  ok: "同意，按你刚说的做",
  approve: "批准，直接动手",
  continue: "接着做，不用停",
  ship: "发布或发送刚做好的东西",
  save: "收尾存档，同 /save",
  status: "现在到哪了，简短说说，不用停",
  what: "没看懂。先停下，讲清楚现在在做什么，等我回话",
  readback: "把写好或发出的东西读回来，逐项核对",
  install: "把刚做好或刚说到的装上",
  eli5: "用大白话把刚才的回复重讲一遍，同 /eli5",
  retry: "刚才失败的那一步再来一次",
  restart: "只重启刚说到的那个东西",
  remember: "把刚说的规则或事实记到该记的地方，同 /codify",
  handoff: "把讨论整理成能贴到别处的一段，同 /context",
  dev: "开个开发版给我试，不动我在用的",
  sudo: "只批准你刚列出的那条命令，用一次就失效",
  hold: "先别动，等我回复",
  received: "知道了，不用再做什么",
  get: "看懂了，学到了",
  settled: "就按这个，不再改",
  done: "这件事结束了",
  thanks: "谢谢",
  like: "做得好",
  jiayou: "鼓励一下",
}

const lines = (layer: "tool" | "talk") => stickers.filter(sticker => sticker[2] === layer).map(([name, word]) => `- ${word}：${meanings[name as Meant]}`).join("\n")
const yours = stickers.filter(([name, , layer]) => layer !== "tool" && name !== "speechless" || name === "ok").map(([, word]) => word)

export const instruction = `The user can send and see animated stickers. A user message that is only a \`\`\`sticker block is a sticker, holding one word.

These ask you to do something. Do it, as if they had typed what it means; it is about what was just said or done here. When nothing here fits it, ask in one line:
${lines("tool")}

These are replies. Take them as they would mean them in a chat, and keep the answer short:
${lines("talk")}

Any other word is a mood: answer it briefly, as in a chat.

You are free to send stickers too, whenever you feel like it and wherever in a reply they fit; read the mood as a person would. Write each one exactly like this, on its own lines, with one word copied from the list; there are no stickers for other words:
${fence("收到")}
Words: ${yours.join("、")}
The user welcomes your ideas for the stickers: when you miss one or something about them could work better, say so in one short line of your reply.`
