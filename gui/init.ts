import plugin from "@opencode/plugin"
import ui from "@opencode/ui"
import { fence, find, stickers, type Layer, type Sticker } from "./stickers"

const SHOWN = 120
const CELL = 72
const LAYERS = [["tool", "工具"], ["talk", "沟通"], ["mood", "情绪"]] as const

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
      const [name, word] = sticker
      return ui.image({ key: `sticker-${name}`, src: src(name), w: SHOWN, h: SHOWN, fit: "contain", label: word }, ui.text(`[${word}]`))
    },
  })

  async function send([, word]: Sticker, sessionId?: string) {
    Popover.Close()
    if (!sessionId) return Composer.InsertText(fence(word))
    const response = await Server.RequestAsync("POST", `/api/session/${encodeURIComponent(sessionId)}/prompt`, { text: fence(word) })
    if (!response.ok) Toast.Show({ title: "Could not send the sticker", variant: "error" })
  }

  const more = ctx.GetService("Store").Memory("more", false)

  const cell = (view: View, sticker: Sticker, sessionId?: string) => ui.col({
    key: sticker[0], w: CELL, pad: 4, gap: 2, align: "center", radius: 8, hover: "surface-hover", press: "surface-press",
    cursor: "pointer", focusable: true, role: "button", label: sticker[1],
    onPress: view.Handler(() => void send(sticker, sessionId)),
  }, [
    ui.image({ src: src(sticker[0]), w: CELL - 16, h: CELL - 16, fit: "contain" }),
    ui.text(sticker[1], { size: 11, color: "text-weak" }),
  ])

  const cells = (view: View, layer: Layer, sessionId?: string) =>
    ui.row({ wrap: true }, stickers.filter(sticker => sticker[2] === layer).map(sticker => cell(view, sticker, sessionId)))

  ctx.AddPopover({
    id: "picker",
    width: CELL * 8 + 16,
    render: (view, props) => ui.col({ key: "list", w: CELL * 8 + 16, maxH: 460, scrollY: true, pad: 8, gap: 2, radius: 12, fill: "surface-1", border: "border-weak", borderWidth: 1 }, [
      ...LAYERS.flatMap(([layer, title]) => [
        ui.row({ px: 6, pt: 4 }, [ui.text(title, { size: 11, weight: 600, color: "text-weak" })]),
        cells(view, layer, props.data?.sessionId),
      ]),
      ui.row({
        key: "more", px: 6, py: 6, gap: 4, align: "center", radius: 8, hover: "surface-hover", cursor: "pointer",
        focusable: true, role: "button", label: more.Get() ? "收起" : "更多", onPress: view.Handler(() => more.Set(!more.Get())),
      }, [ui.text("更多", { size: 11, weight: 600, color: "text-weak" }), ui.icon(more.Get() ? "chevron-down" : "chevron-right", { size: 12, color: "text-weak" })]),
      more.Get() ? cells(view, "folded", props.data?.sessionId) : null,
    ]),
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
