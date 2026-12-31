import { Plugin } from "@opencode/plugin"
import { instruction } from "../gui/stickers.ts"

export default Plugin.define({
  id: "opencode-stickers",
  async setup(ctx) {
    await ctx.session.hook("context", async ({ sessionID, system }) => {
      const session = await ctx.session.get({ sessionID }).catch(() => undefined)
      if (!session || session.parentID) return
      if (!system.some(part => part.type === "text" && part.text === instruction)) system.push({ type: "text", text: instruction })
    })
  },
})
