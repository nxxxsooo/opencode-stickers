// Copies the 240 px stickers next to the desktop part: node sync.mjs <folder with 01-received.gif, …>
import { copyFileSync, mkdirSync, readdirSync } from "node:fs"
import { join } from "node:path"
const from = process.argv[2]
if (!from) throw new Error("Usage: node sync.mjs <sticker folder>")
const to = join(import.meta.dirname, "gui/images")
mkdirSync(to, { recursive: true })
for (const file of readdirSync(from).filter(name => name.endsWith(".gif"))) copyFileSync(join(from, file), join(to, file.replace(/^\d+-/, "")))
