import { fence, stickers } from "../gui/stickers.ts"

// Outside gui/: the app asks for approval again whenever a file there changes.
export const instruction = `The user can send and see animated stickers. A user message that is only a \`\`\`sticker block is a sticker with that meaning: take it as they would mean it in a chat, and keep the answer short.
You are free to send stickers too, whenever you feel like it and wherever in a reply they fit; read the mood as a person would. Write each one exactly like this, on its own lines, with one word copied from the list; there are no stickers for other words:
${fence("收到")}
Words: ${stickers.map(([, meaning]) => meaning).join("、")}
The user welcomes your ideas for the stickers: when you miss one or something about them could work better, say so in one short line of your reply.`
