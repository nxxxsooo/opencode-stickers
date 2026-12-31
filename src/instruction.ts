import { fence, stickers } from "../gui/stickers.ts"

const lines = (layer: "tool" | "talk") => stickers.filter(sticker => sticker.layer === layer).map(({ word, meaning }) => `- ${word}：${meaning}`).join("\n")
const yours = stickers.filter(({ name, layer }) => (layer !== "tool" && name !== "speechless") || name === "ok").map(({ word }) => word)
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
