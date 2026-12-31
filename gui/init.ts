import plugin from "@opencode/plugin"
import ui from "@opencode/ui"
import { fence, find, stickers, type Sticker } from "./stickers"

const SHOWN = 120
const CELL = 72

const src = (name: string) => `images/${name}.gif`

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
      const [name, meaning] = sticker
      return ui.image({ key: `sticker-${name}`, src: src(name), w: SHOWN, h: SHOWN, fit: "contain", label: meaning }, ui.text(`[${meaning}]`))
    },
  })

  async function send([, meaning]: Sticker, sessionId?: string) {
    Popover.Close()
    if (!sessionId) return Composer.InsertText(fence(meaning))
    const response = await Server.RequestAsync("POST", `/api/session/${encodeURIComponent(sessionId)}/prompt`, { text: fence(meaning) })
    if (!response.ok) Toast.Show({ title: "Could not send the sticker", variant: "error" })
  }

  ctx.AddPopover({
    id: "picker",
    width: CELL * 8 + 16,
    render: (view, props) => ui.row({ w: CELL * 8 + 16, pad: 8, wrap: true, radius: 12, fill: "surface-1", border: "border-weak", borderWidth: 1 }, stickers.map(sticker => ui.col({
      key: sticker[0], w: CELL, pad: 4, gap: 2, align: "center", radius: 8, hover: "surface-hover", press: "surface-press",
      cursor: "pointer", focusable: true, role: "button", label: sticker[1],
      onPress: view.Handler(() => void send(sticker, props.data?.sessionId)),
    }, [
      ui.image({ src: src(sticker[0]), w: CELL - 16, h: CELL - 16, fit: "contain" }),
      ui.text(sticker[1], { size: 11, color: "text-weak" }),
    ]))),
  })

  ctx.AddSlot({
    id: "button",
    at: "composer.toolbar",
    // Ahead of other plugins' buttons and apart from them: the host leaves only 2 pt between two.
    order: -10,
    // The host rekeys a slot's root node, so the popover's anchor sits one level in.
    render: (view, props) => ui.row({ mr: 16 }, [ui.iconButton({
      key: "stickers", icon: "sticker", label: "表情", variant: "ghost",
      onPress: view.Handler(() => Popover.Open({ id: "picker", anchorKey: "stickers", side: "top", data: { sessionId: props.sessionId } })),
    })]),
  })
})
