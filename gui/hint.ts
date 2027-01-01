import ui from "@opencode/ui"
import { color, font, size, text } from "./panel-tokens"
import { lineAt, suggest } from "./search"
import { src, type Line, type Sticker, type Used } from "./stickers"

// In seconds.
const FRAME = 0.03

/** Above the message box: the stickers that say what a short draft says, or a line of its own in a longer one. A click or Tab sends one in place of the draft, or puts it in place of the line. */
export function addHint(ctx: WindowContext, used: StoreValue<Used>, send: (sticker: Sticker, sessionId?: string, line?: Line) => Promise<void>) {
  const Composer = ctx.GetService("Composer")
  const draft = ctx.GetService("Store").Memory("draft", "")
  let session: string | undefined

  Composer.TextChanged.Connect(typed => draft.Set(typed))

  const hits = () => suggest(draft.Get(), used.Get(), Composer.Selection().stop)

  async function take(sticker: Sticker, sessionId?: string) {
    const line = lineAt(Composer.Text(), Composer.Selection().stop)
    if (line) return send(sticker, sessionId, line)
    Composer.SetText("")
    draft.Set("")
    // The message box counts as empty only once it has drawn.
    await task.wait(FRAME)
    await send(sticker, sessionId)
  }

  ctx.AddCommand({
    id: "take-hint", title: text.take, bind: "tab", editable: true, hidden: true,
    enabled: () => hits().length > 0,
    run: () => {
      const [first] = hits()
      if (!first || !Composer.Focused() || Composer.Composing()) return false
      void take(first, session)
    },
  })

  ctx.AddSlot({
    id: "hint",
    at: "composer.before",
    render: (view, props) => {
      session = props.sessionId
      const found = hits()
      if (!found.length) return null
      return ui.row({ pb: size.hintGap }, [
        ui.row({ pad: size.hintPad, gap: size.hintPad, radius: size.hintRadius, fill: color.panel, border: color.border, borderWidth: size.borderWidth }, found.map((sticker, index) => ui.frame({
          key: `hint-${sticker.name}`, direction: "row", align: "center", gap: size.hintPad, pr: size.hintPadX, radius: size.cellRadius,
          fill: index ? undefined : color.hover, hover: color.hover, press: color.press, cursor: "pointer", role: "button",
          label: [sticker.word, sticker.meaning].filter(Boolean).join("，"), help: sticker.meaning, helpSide: "top",
          onPress: view.Handler(() => void take(sticker, props.sessionId)),
        }, [
          ui.image({ src: src(sticker.name), w: size.hintArt, h: size.hintArt, fit: "contain" }),
          ui.text(sticker.word, { ...font.meaning, color: color.name }),
          index ? null : ui.text("Tab", { ...font.heading, color: color.meaning }),
        ]))),
      ])
    },
  })
}
