import ui from "@opencode/ui"
import { color, font, size, text, width } from "./panel-tokens"
import { search } from "./search"
import { find, pastOf, pin, rowOf, rows, sections, slotAt, slots, src, tabAt, unpin, type Pins, type Row, type Sticker, type Tab, type Used } from "./stickers"

// Long enough for the list to have drawn, in seconds.
const FRAME = 0.03
// How far the pointer goes, in points, before a press is a drag.
const DRAG = 5

export function addPicker(ctx: WindowContext, used: StoreValue<Used>, send: (sticker: Sticker, sessionId?: string) => Promise<void>) {
  const Popover = ctx.GetService("Popover")
  const Menu = ctx.GetService("Menu")
  const Store = ctx.GetService("Store")
  const pins = Store.Value<Pins>("pins", {})
  // The counts as the panel opened, so that nothing moves while it is open.
  const counts = Store.Memory<Used>("counts", {})
  const tab = Store.Memory<Tab>("tab", "home")
  const jump = Store.Memory<number | null>("jump", null)
  const pointed = Store.Memory<string | null>("pointed", null)
  const drag = Store.Memory<{ name: string; x: number; y: number; slot?: number } | null>("drag", null)
  const query = Store.Memory("query", "")
  const at = Store.Memory("at", 0)
  const field = ctx.CreateEditor()
  let session: string | undefined
  let dragged = false

  const common = () => slots(pins.Get(), counts.Get())
  const found = () => search(query.Get(), counts.Get(), true)

  field.Changed.Connect(typed => {
    query.Set(typed.trim())
    at.Set(0)
    pointed.Set(null)
  })
  field.KeyPressed.Connect(key => {
    if (key === "Escape") return query.Get() ? field.SetText("") : Popover.Close()
    const step = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -size.columns, ArrowDown: size.columns }[key]
    if (!step || !query.Get()) return
    const next = at.Get() + step
    if (next < 0 || next >= found().length) return
    at.Set(next)
    pointed.Set(null)
    jump.Set(Math.floor(next / size.columns))
  })

  async function menu(name: string, anchorKey: string) {
    const fixed = Object.values(pins.Get()).includes(name)
    const picked = await Menu.OpenAsync({ anchorKey, label: text.common, items: [{ id: "pin", title: fixed ? text.unpin : text.pin }] })
    if (picked) pins.Set(fixed ? unpin(pins.Get(), name) : pin(pins.Get(), common(), name))
  }

  /** `index` counts from the start of its row, or of the search results; `slot` tells where in 常用 a drag would land. */
  function cell(view: View, sticker: Sticker, group: Row["id"], index: number, slot: (x: number, y: number) => number | undefined, sessionId?: string) {
    const { name, word, meaning } = sticker
    const key = `${group}:${name}`
    const fixed = group === "common" && pins.Get()[index] === name
    const chosen = group === "found" && index === at.Get()
    const moving = drag.Get()
    const lifted = moving?.name === name ? moving : undefined
    return ui.frame({
      key, direction: "col", w: size.cell, pad: size.cellPad, align: "center", radius: size.cellRadius,
      fill: chosen || (group === "common" && moving?.slot === index) ? color.hover : undefined,
      offset: lifted && { x: lifted.x, y: lifted.y }, raise: !!lifted,
      hover: color.hover, press: color.press, cursor: "pointer", focusable: true, role: "button",
      label: [word, meaning, fixed ? text.fixed : undefined].filter(Boolean).join("，"),
      onPress: view.Handler(() => { if (!dragged) void send(sticker, sessionId) }),
      // Not ui.dragItem: it takes the press, and a click would no longer send.
      onDrag: group === "found" ? undefined : view.Handler(({ phase, dx = 0, dy = 0, cancelled }) => {
        if (phase === "down") dragged = false
        if (phase === "move" && (dragged ||= Math.hypot(dx, dy) > DRAG)) drag.Set({ name, x: dx, y: dy, slot: slot(dx, dy) })
        if (phase !== "up" || !dragged) return
        const to = slot(dx, dy)
        drag.Set(null)
        if (!cancelled && to !== undefined) pins.Set(pin(pins.Get(), common(), name, to))
      }),
      onContextMenu: view.Handler(() => { if (group !== "found") void menu(name, key) }),
      onHover: view.Handler(event => {
        if (event.entered) pointed.Set(name)
        else if (pointed.Get() === name) pointed.Set(null)
      }),
    }, [
      ui.image({ src: src(name), w: size.art, h: size.art, fit: "contain" }),
      fixed ? ui.box({ pin: { left: size.dotInset, top: size.dotInset }, w: size.dot, h: size.dot, radius: size.dot / 2, fill: color.fixed }) : null,
    ])
  }

  function row(view: View, all: Row[], index: number, sessionId?: string) {
    const { id, title, items } = all[index]!
    return ui.col({}, [
      title && id !== "found" ? ui.row({ pl: size.signInset, pt: index ? size.signTop : 0, pb: size.signBottom }, [
        ui.row({ px: size.signPadX, py: size.signPadY, radius: size.signRadius, rotate: size.signTilt, fill: color.group[id] }, [ui.text(title, { ...font.heading, color: color.onGroup })]),
      ]) : null,
      ui.row({}, items.map((sticker, column) => cell(view, sticker, id, id === "found" ? index * size.columns + column : column, (x, y) => slotAt(all, index, column, x, y), sessionId))),
    ])
  }

  function list(view: View, sessionId?: string) {
    const searching = query.Get() !== ""
    const all = rows(searching ? [{ id: "found", items: found() }] : sections(common()))
    if (!all.length) return ui.col({ h: size.scrollMax, pad: size.nothingPad }, [ui.text(text.nothing, { ...font.meaning, color: color.meaning })])
    return ui.virtualList({
      // A list of its own for the search, so that it starts at the top and the other keeps its place.
      key: searching ? "found" : "list", h: size.scrollMax, pad: size.panelPad, count: all.length, estimatedRowHeight: size.row,
      version: JSON.stringify([pins.Get(), counts.Get(), query.Get(), at.Get(), sessionId]),
      // While one is dragged, only its row and 常用 are drawn again.
      rowVersions: all.map(({ id, items }) => id === "common" || items.some(({ name }) => name === drag.Get()?.name) ? JSON.stringify(drag.Get()) : ""),
      rowKey: index => `row-${all[index]!.id}:${index}`,
      renderRow: index => row(view, all, index, sessionId),
      scrollToIndex: jump.Get() ?? undefined,
      onScroll: view.Handler(event => {
        if (searching || jump.Get() !== null) return
        const next = tabAt(all, event.y ?? 0)
        if (next !== tab.Get()) tab.Set(next)
      }),
    })
  }

  async function go(next: Tab) {
    if (query.Get()) {
      field.SetText("")
      query.Set("")
      await task.wait(FRAME)
    }
    const all = rows(sections(common()))
    const index = rowOf(all, next)
    pointed.Set(null)
    tab.Set(next)
    jump.Set(pastOf(all, index))
    await task.wait(FRAME)
    jump.Set(index)
    await task.wait(FRAME)
    jump.Set(null)
  }

  function saying() {
    const name = pointed.Get()
    const sticker = name ? find(name) : query.Get() ? found()[at.Get()] : undefined
    if (!sticker) return [ui.text(query.Get() ? "" : text.hint, { ...font.meaning, color: color.meaning, truncate: true })]
    return [
      ui.text(sticker.word, { ...font.name, color: color.name }),
      ui.row({ grow: 1, minW: 0 }, [ui.text(sticker.meaning ?? "", { ...font.meaning, color: color.meaning, truncate: true })]),
    ]
  }

  ctx.AddPopover<{ sessionId?: string }>({
    id: "picker",
    width,
    render: (view, props) => ui.frame({ direction: "col", w: width, radius: size.panelRadius, clip: size.panelRadius, fill: color.panel, border: color.border, borderWidth: size.borderWidth }, [
      ui.row({ px: size.barPadX, py: size.barPadX, align: "center" }, [
        ui.field({
          key: "search", grow: 1, editor: field, icon: "magnifying-glass", placeholder: text.search, label: text.searchLabel, clearable: query.Get() !== "",
          keys: query.Get() ? ["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Escape"] : ["Escape"],
          onSubmit: view.Handler(() => {
            const sticker = query.Get() ? found()[at.Get()] : undefined
            if (sticker) void send(sticker, session)
          }),
        }),
      ]),
      ui.box({ h: size.borderWidth, fill: color.border }),
      list(view, props.data?.sessionId),
      ui.box({ h: size.borderWidth, fill: color.border }),
      ui.row({ h: size.bar, px: size.barPadX, gap: size.barGap, align: "center" }, [
        ui.segmented({
          key: "tabs", showLabels: true, value: tab.Get(), items: text.tabs.map(([id, label]) => ({ id, label, key: `tab-${id}` })),
          onChange: view.Handler(event => { void go(event.value as Tab) }),
        }),
        ui.row({ grow: 1, minW: 0, gap: size.nameGap, align: "center" }, saying()),
      ]),
    ]),
  })

  return (anchorKey: string, sessionId?: string) => {
    session = sessionId
    counts.Set(used.Get())
    field.SetText("")
    query.Set("")
    at.Set(0)
    drag.Set(null)
    pointed.Set(null)
    tab.Set("home")
    jump.Set(null)
    Popover.Open({ id: "picker", anchorKey, side: "top", data: { sessionId } })
    field.Focus()
  }
}
