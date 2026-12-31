import plugin from "@opencode/plugin"
import ui from "@opencode/ui"
import { addPicker } from "./panel"
import { fence, find, src, type Sticker } from "./stickers"

const SHOWN = 120

export default plugin.defineWindow(ctx => {
  const Server = ctx.GetService("Server")
  const Composer = ctx.GetService("Composer")
  const Popover = ctx.GetService("Popover")
  const Toast = ctx.GetService("Toast")

  ctx.AddCodeBlock({
    id: "sticker",
    languages: ["sticker"],
    render: (_view, props) => {
      const sticker = find(props.code)
      if (!sticker) return props.streaming ? ui.box({ h: SHOWN }) : ui.text(`[${props.code.trim()}]`, { color: "text-weak" })
      const { name, word } = sticker
      return ui.image({ key: `sticker-${name}`, src: src(name), w: SHOWN, h: SHOWN, fit: "contain", label: word }, ui.text(`[${word}]`))
    },
  })

  async function send({ word }: Sticker, sessionId?: string) {
    Popover.Close()
    if (!sessionId) return Composer.InsertText(fence(word))
    const response = await Server.RequestAsync("POST", `/api/session/${encodeURIComponent(sessionId)}/prompt`, { text: fence(word) })
    if (!response.ok) Toast.Show({ title: "Could not send the sticker", variant: "error" })
  }

  const openPicker = addPicker(ctx, send)

  ctx.AddSlot({
    id: "button",
    at: "composer.toolbar",
    // Ahead of other plugins' buttons and apart from them: the host leaves only 2 pt between two.
    order: -10,
    // The host rekeys a slot's root node, so the popover's anchor sits one level in.
    render: (view, props) => ui.row({ mr: 16 }, [ui.iconButton({
      key: "stickers", icon: "sticker", label: "表情", variant: "ghost",
      onPress: view.Handler(() => openPicker("stickers", props.sessionId)),
    })]),
  })
})
