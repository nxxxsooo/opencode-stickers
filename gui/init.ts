import plugin from "@opencode/plugin"
import ui from "@opencode/ui"
import { addHint } from "./hint"
import { addPicker } from "./panel"
import { fence, find, inline, src, type Line, type Sticker, type Used } from "./stickers"

const SHOWN = 120

export default plugin.defineWindow(ctx => {
  const Server = ctx.GetService("Server")
  const Composer = ctx.GetService("Composer")
  const Popover = ctx.GetService("Popover")
  const Toast = ctx.GetService("Toast")
  const used = ctx.GetService("Store").Value<Used>("used", {})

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

  function insert(word: string, line?: Line) {
    const text = Composer.Text()
    const { start, stop } = Composer.Selection()
    if (line) {
      Composer.SetSelection(line.start, line.stop)
      Composer.InsertText(inline(text.slice(0, line.start) + text.slice(line.stop), line.start, word))
    } else {
      // Selected text stays: the sticker goes behind it.
      if (start !== stop) Composer.SetSelection(stop, stop)
      Composer.InsertText(inline(text, stop, word))
    }
    Composer.Focus()
  }

  /** `line` is the line of the draft that the sticker takes the place of. */
  async function send({ name, word }: Sticker, sessionId?: string, line?: Line) {
    Popover.Close()
    used.Set({ ...used.Get(), [name]: (used.Get()[name] ?? 0) + 1 })
    if (!sessionId || !Composer.IsEmpty()) return insert(word, line)
    const response = await Server.RequestAsync("POST", `/api/session/${encodeURIComponent(sessionId)}/prompt`, { text: fence(word) })
    if (!response.ok) Toast.Show({ title: "Could not send the sticker", variant: "error" })
  }

  const openPicker = addPicker(ctx, used, send)
  addHint(ctx, used, send)

  ctx.AddSlot({
    id: "button",
    at: "composer.toolbar",
    // Ahead of other plugins' buttons.
    order: -10,
    // The host rekeys a slot's root node, so the popover's anchor sits one level in.
    render: (view, props) => ui.row({}, [ui.iconButton({
      key: "stickers", icon: "sticker", label: "表情", variant: "ghost",
      onPress: view.Handler(() => openPicker("stickers", props.sessionId)),
    })]),
  })
})
