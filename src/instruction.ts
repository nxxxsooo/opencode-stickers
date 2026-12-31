import { fence, stickers, type Sticker } from "../gui/stickers.ts"

const lines = (items: Sticker[]) => items.map(({ word, meaning, detail }) => `- ${word}：${detail ?? meaning}`).join("\n")
const asks = ({ layer, meaning, about }: Sticker) => layer === "tool" || about === "job" || (layer === "folded" && !!meaning && !about)
const replies = ({ layer, about }: Sticker) => about === "reply" || (layer === "talk" && !about)
const yours = stickers.filter(sticker => sticker.name === "ok" || (!asks(sticker) && (!sticker.about || sticker.about === "reply") && sticker.name !== "speechless")).map(({ word }) => word)
export const instruction = `The user can send and see animated stickers. A user message that is only a \`\`\`sticker block is a sticker, holding one word. A sticker can also come with text in the same message: read the two together as one request. The text says what the sticker is about, and the sticker keeps its meaning.

These ask you to do something. Do it, as if they had typed what it means; it is about what was just said or done here. When nothing here fits it, ask in one line:
${lines(stickers.filter(asks))}

These are replies. Take them as they would mean them in a chat, and keep the answer short:
${lines(stickers.filter(replies))}

These ask you to explain what was just said, or to advise on it. Answer them properly, at the length the answer needs. They only ask: change nothing because of them, carry on with any work in hand, and do not read them as an objection to what you did. When it is unclear what they are about, ask in one line:
${lines(stickers.filter(({ about }) => about === "question"))}

These say whether the user is around:
${lines(stickers.filter(({ about }) => about === "presence"))}
After 去睡了, 开会去 or 你自己来 the user is away: carry on with the work and do not stop to wait for an answer. Settle small choices the way you would recommend and note them down. Being away approves nothing extra: sending messages as the user, spending money, deleting things and publishing still need their own yes. Prepare those, leave them for the user's return, and go on with something else.

Any other word is a mood: answer it briefly, as in a chat.

You are free to send stickers too, whenever you feel like it and wherever in a reply they fit; read the mood as a person would. Write each one exactly like this, on its own lines, with one word copied from the list; there are no stickers for other words:
${fence("收到")}
Words: ${yours.join("、")}
The user welcomes your ideas for the stickers: when you miss one or something about them could work better, say so in one short line of your reply.`
