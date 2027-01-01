import ui from "@opencode/ui"
import { color, font, size, text, width } from "./panel-tokens"
import { pastOf, rowOf, rows, src, stickers, tabAt, toggled, usual, type Row, type Section, type Sticker, type Tab } from "./stickers"

// Long enough for the list to have drawn, in seconds.
const FRAME = 0.03

export function addPicker(ctx: WindowContext, send: (sticker: Sticker, sessionId?: string) => Promise<void>) {
  const Popover = ctx.GetService("Popover")
  const Menu = ctx.GetService("Menu")
  const Store = ctx.GetService("Store")
  const common = Store.Value<string[]>("stars", usual)
  const tab = Store.Memory<Tab>("tab", "home")
  const jump = Store.Memory<number | null>("jump", null)
  const organising = Store.Memory("organising", false)
  const pointed = Store.Memory<string | null>("pointed", null)

  const toggle = (name: string) => common.Set(toggled(common.Get(), name))

  async function menu(name: string, anchorKey: string) {
    const added = common.Get().includes(name)
    const picked = await Menu.OpenAsync({
      anchorKey, label: text.common,
      items: [{ id: "star", title: added ? text.remove : text.add, icon: added ? "star-fill" : "star" }],
    })
    if (picked) toggle(name)
  }

  function cell(view: View, sticker: Sticker, group: Section["id"], sessionId?: string) {
    const { name, word, meaning } = sticker
    const key = `${group}:${name}`
    const added = common.Get().includes(name)
    const editing = organising.Get()
    return ui.frame({
      key, direction: "col", w: size.cell, pad: size.cellPad, gap: size.cellGap, align: "center", radius: size.cellRadius,
      hover: color.hover, press: color.press, cursor: "pointer", focusable: true, role: "button",
      label: [word, meaning, editing ? (added ? text.remove : text.add) : undefined].filter(Boolean).join("，"),
      onPress: view.Handler(() => editing ? toggle(name) : void send(sticker, sessionId)),
      onContextMenu: view.Handler(() => { if (!editing) void menu(name, key) }),
      onHover: view.Handler(event => {
        if (event.entered) pointed.Set(name)
        else if (pointed.Get() === name) pointed.Set(null)
      }),
    }, [
      ui.image({ src: src(name), w: size.art, h: size.art, fit: "contain" }),
      ui.row({ gap: size.starGap, align: "center" }, [
        editing
          ? ui.icon(added ? "star-fill" : "star", { size: size.star, color: added ? color.starOn : color.starOff })
          : null,
        ui.text(word, { ...font.label, color: color.label }),
      ]),
    ])
  }

  function row(view: View, { id, title, items }: Row, index: number, sessionId?: string) {
    return ui.col({}, [
      title ? ui.row({ pl: size.signInset, pt: index ? size.signTop : 0, pb: size.signBottom }, [
        ui.row({ px: size.signPadX, py: size.signPadY, radius: size.signRadius, rotate: size.signTilt, fill: color.group[id] }, [ui.text(title, { ...font.heading, color: color.onGroup })]),
      ]) : null,
      ui.row({}, items.map(sticker => cell(view, sticker, id, sessionId))),
    ])
  }

  function list(view: View, sessionId?: string) {
    const all = rows(common.Get(), organising.Get())
    return ui.virtualList({
      key: "list", h: size.scrollMax, pad: size.panelPad, count: all.length, estimatedRowHeight: size.row,
      version: JSON.stringify([common.Get(), organising.Get(), sessionId]),
      rowKey: index => `row-${all[index]!.id}:${all[index]!.items[0]!.name}`,
      renderRow: index => row(view, all[index]!, index, sessionId),
      scrollToIndex: jump.Get() ?? undefined,
      onScroll: view.Handler(event => {
        if (jump.Get() !== null) return
        const next = tabAt(all, event.y ?? 0)
        if (next !== tab.Get()) tab.Set(next)
      }),
    })
  }

  async function go(next: Tab) {
    const all = rows(common.Get(), organising.Get())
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
    if (organising.Get()) return text.organising
    const sticker = stickers.find(({ name }) => name === pointed.Get())
    if (sticker) return sticker.meaning ?? sticker.word
    return common.Get().join() === usual.join() ? text.hint : ""
  }

  ctx.AddPopover<{ sessionId?: string }>({
    id: "picker",
    width,
    render: (view, props) => ui.frame({ direction: "col", w: width, radius: size.panelRadius, clip: size.panelRadius, fill: color.panel, border: color.border, borderWidth: size.borderWidth }, [
      list(view, props.data?.sessionId),
      ui.box({ h: size.borderWidth, fill: color.border }),
      ui.row({ h: size.bar, px: size.barPadX, gap: size.barGap, align: "center" }, [
        ui.segmented({
          key: "tabs", showLabels: true, value: tab.Get(), items: text.tabs.map(([id, label]) => ({ id, label, key: `tab-${id}` })),
          onChange: view.Handler(event => { void go(event.value as Tab) }),
        }),
        ui.row({ grow: 1, minW: 0 }, [ui.text(saying(), { ...font.meaning, color: color.meaning, truncate: true })]),
        ui.button({
          key: "organise", size: "small", variant: organising.Get() ? "contrast" : "ghost",
          text: organising.Get() ? text.finish : text.organise, icon: organising.Get() ? undefined : "star",
          onPress: view.Handler(() => organising.Set(!organising.Get())),
        }),
      ]),
    ]),
  })

  return (anchorKey: string, sessionId?: string) => {
    organising.Set(false)
    pointed.Set(null)
    tab.Set("home")
    jump.Set(null)
    Popover.Open({ id: "picker", anchorKey, side: "top", data: { sessionId } })
  }
}
