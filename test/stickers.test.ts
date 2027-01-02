import { expect, test } from "bun:test"
import { lineAt, search, suggest } from "../gui/search.ts"
import { fence, find, inline, pastOf, pin, rowOf, rows, sections, slotAt, slots, stickers, tabAt, tops, unpin, usual, type Pins, type Used } from "../gui/stickers.ts"
import { size } from "../gui/panel-tokens"
import { instruction } from "../src/instruction.ts"

test("finds a sticker by word or file name", () => {
  expect(find(" 收到\n")?.name).toBe("received")
  expect(find("Doge")?.word).toBe("狗头")
  expect(find("dev 版")?.name).toBe("dev")
  expect(find("提 pr")?.name).toBe("pr")
  expect(find("？")?.name).toBe("what")
  expect(find("不客气")).toBeUndefined()
})

test("a sticker put into a draft stands on lines of its own", () => {
  const put = (text: string, caret = text.length) => text.slice(0, caret) + inline(text, caret, "发") + text.slice(caret)
  expect(put("")).toBe(`${fence("发")}\n`)
  expect(put("标题改短")).toBe(`标题改短\n${fence("发")}\n`)
  expect(put("标题改短\n")).toBe(`标题改短\n${fence("发")}\n`)
  expect(put("前后", 1)).toBe(`前\n${fence("发")}\n后`)
  expect(put("前\n后", 1)).toBe(`前\n${fence("发")}\n后`)
  expect(put(put("好"))).toBe(`好\n${fence("发")}\n${fence("发")}\n`)
})

test("the instruction says how to take a sticker that comes with text", () => {
  expect(instruction).toContain("A sticker can also come with text in the same message")
})

test("no two stickers answer to the same word", () => {
  const words = stickers.flatMap(({ name, word }) => [...new Set([name, word.toLowerCase()])])
  expect(new Set(words).size).toBe(words.length)
})

test("the instruction explains every sticker with a meaning and offers the assistant all of them", () => {
  for (const { word, group, meaning, detail } of stickers) if (!["chat", "folded", "hidden"].includes(group) || meaning) {
    expect(meaning).toBeTruthy()
    expect(instruction).toContain(`- ${word}：${detail ?? meaning}`)
  }
  const offered = instruction.match(/^Words: (.*)$/m)![1]!.split("、")
  expect(offered).toEqual(words(stickers.filter(({ group }) => group !== "hidden")))
})

test("each sticker is explained under the heading that says how to take it", () => {
  const [asks, replies, questions] = ["These ask you to do something", "These are replies", "These ask you to explain"].map(start => instruction.split("\n\n").find(part => part.startsWith(start))!)
  for (const word of ["给我看", "交接", "记住", "加上", "快一点", "提 PR", "宣传", "装修", "提交", "下一件", "先这样", "现在就干", "复述"]) expect(asks).toContain(`- ${word}：`)
  for (const word of ["收到", "定了", "让我想想", "GET", "期待"]) expect(replies).toContain(`- ${word}：`)
  for (const word of ["怎么办", "为什么", "总结", "展望"]) expect(questions).toContain(`- ${word}：`)
  expect(asks).not.toContain("- GET：")
  expect(replies).not.toContain("- 加上：")
})

test("the repository stickers share one rule for a messy state, and each stops where it says", () => {
  const rule = instruction.split("\n\n").find(part => part.startsWith("提交, 提 PR, 合并, 发 and 上线"))!
  for (const word of ["提交", "提 PR", "合并", "发", "上线"]) expect(instruction).toContain(`- ${word}：`)
  for (const part of ["commit them first, without asking", "提交 ends at the push", "合并 at the merged main", "Never throw changes away", "in plain words"]) expect(rule).toContain(part)
})

const words = (list: { word: string }[]) => list.map(({ word }) => word)

test("the assistant asks for replies only in words that have a sticker", () => {
  const rule = instruction.split("\n\n").find(part => part.startsWith("When you ask the user to reply with a word"))!
  const words = rule.match(/\p{Script=Han}+/gu)!
  expect(words.length).toBeGreaterThan(0)
  for (const word of words) expect(instruction).toContain(`- ${word}：`)
  expect(instruction).toContain("Suggest a new sticker only when the need keeps coming back")
})

test("常用 starts with the usual eight, then follows the clicks", () => {
  const named = (used: Used, pins: Pins = {}) => slots(pins, used)
  expect(named({})).toEqual(usual)
  expect(named({ doge: 3 })).toEqual(usual)
  expect(named({ doge: 30, save: 2 })).toEqual(["doge", "save", "ok", "approve", "thisone", "status", "readback", "ship"])
  expect(named({ speechless: 99, gone: 99 })).toEqual(usual)
})

test("a pinned sticker keeps its slot, whatever the clicks say", () => {
  const pins = pin({}, slots({}, {}), "doge", 1)
  expect(pins).toEqual({ 1: "doge" })
  expect(slots(pins, { why: 99 })).toEqual(["why", "doge", "ok", "approve", "thisone", "status", "readback", "ship"])
  expect(slots(unpin(pins, "doge"), {})).toEqual(usual)
})

test("pinning never loses another pin: they swap, or it moves to a free slot", () => {
  const first = pin(pin({}, usual, "ok", 0), usual, "doge", 1)
  expect(pin(first, slots(first, {}), "doge", 0)).toEqual({ 0: "doge", 1: "ok" })
  expect(Object.values(pin(first, slots(first, {}), "why", 0)).sort()).toEqual(["doge", "ok", "why"])
  expect(pin({}, usual, "ship")).toEqual({ 5: "ship" })
  expect(pin({}, usual, "doge")).toEqual({ 7: "doge" })
  const full = Object.fromEntries(usual.map((name, slot) => [slot, name]))
  expect(pin(full, usual, "doge", 2)[2]).toBe("doge")
})

test("a dragged sticker lands in the slot of 常用 it is over, and nowhere else", () => {
  const list = rows(sections(usual))
  const ask = rowOf(list, "ask")
  const up = tops(list)[0]! - tops(list)[ask]!
  expect(slotAt(list, 0, 2, 72 * 3 + 20, 10)).toBe(5)
  expect(slotAt(list, ask, 4, -72 * 3, up)).toBe(1)
  expect(slotAt(list, ask, 4, -72 * 3, up + 72)).toBeUndefined()
  expect(slotAt(list, ask, 4, -72 * 5, up)).toBeUndefined()
})

test("the list holds every sticker once, eight to a row", () => {
  const list = rows(sections(usual))
  const shown = list.flatMap(({ items }) => items)
  const all = stickers.filter(({ group }) => group !== "hidden")
  expect(shown.length).toBe(all.length)
  expect(new Set(shown)).toEqual(new Set(all))
  expect(Math.max(...list.map(({ items }) => items.length))).toBe(8)
  expect(list.flatMap(({ title }) => title ?? [])).toEqual(["常用", "决定", "提问", "动手", "聊天", "更多"])
})

test("the search takes the word, pinyin, initials, other names and the meaning", () => {
  const first = (query: string) => search(query, {}, true)[0]?.word
  for (const query of ["上线", "shangxian", "sx", "部署", "deploy", " SX "]) expect(first(query)).toBe("上线")
  expect(first("fa")).toBe("发")
  expect(first("并排")).toBe("多做几个")
  expect(first("提 pr")).toBe("提 PR")
  expect(first("666")).toBe("666")
  expect(search("没有这个", {}, true)).toEqual([])
  expect(search(" ", {}, true)).toEqual([])
  expect(words(search("无语", {}, true))).toEqual(["无语"])
})

test("recap and status find 总结, and xzy finds 先这样", () => {
  const names = (query: string) => search(query, {}, false).map(({ name }) => name)
  expect(names("recap")[0]).toBe("summary")
  expect(names("status")).toEqual(["status", "summary"])
  expect(names("xzy")[0]).toBe("fornow")
})

test("equal matches come most used first", () => {
  expect(first2("好", { fine: 1, mydone: 9 })).toEqual(["OK", "好的"])
  expect(words(search("重", { restart: 2 }, true)).slice(0, 2)).toEqual(["重启", "重试"])
})
const first2 = (query: string, used: Used) => words(search(query, used, false)).slice(0, 2)

test("every sticker in the picker can be typed: no two share a pinyin or another name", () => {
  for (const sticker of stickers) if (sticker.group !== "hidden") expect(search(sticker.word, {}, false)[0]).toBe(sticker)
})

test("a short draft brings up stickers, a sentence does not", () => {
  expect(words(suggest("ok", {}))[0]).toBe("OK")
  expect(words(suggest("continue", {}))).toEqual(["继续"])
  expect(words(suggest("发吧", {}))[0]).toBe("发")
  expect(words(suggest("zhuang", {}))[0]).toBe("装")
  expect(suggest("好", {}).length).toBeLessThanOrEqual(4)
  for (const draft of ["", " ", "a", "1", "/status", "标题再改短一点，然后继续", fence("发")]) expect(suggest(draft, {})).toEqual([])
})

test("a line of its own in a longer draft brings up the stickers it says in full", () => {
  const quote = "> 旧的那版我建议删掉。\n\n"
  for (const [line, word] of [["ok", "OK"], ["jixu", "继续"], ["发吧", "发"], ["好", "OK"], [" 可以 ", "可以"]]) expect(words(suggest(quote + line, {}))[0]).toBe(word!)
  for (const line of ["", "这", "不", "ch", "可以优化一次", "> ok", "那就，继续"]) expect(suggest(quote + line, {})).toEqual([])
  const between = `${quote}ok\n\n> 第二条`
  expect(words(suggest(between, {}, quote.length + 2))[0]).toBe("OK")
  expect(lineAt(between, quote.length + 2)).toEqual({ start: quote.length, stop: quote.length + 2 })
  expect(suggest(between, {})).toEqual([])
  expect(lineAt("\nok\n好", 0)).toEqual({ start: 0, stop: 0 })
})

test("a sticker already in the draft brings up nothing, the line after it does", () => {
  const draft = `先改标题\n${fence("继续")}\n`
  expect(suggest(draft, {}, draft.indexOf("继续") + 2)).toEqual([])
  expect(words(suggest(`${draft}ok`, {}))[0]).toBe("OK")
})

test("the tab follows the scroll, down to the short groups at the end", () => {
  for (const common of [usual, slots({ 0: "doge" }, { why: 50, how: 50 })]) {
    const list = rows(sections(common))
    const seen = Array.from({ length: 200 }, (_, step) => tabAt(list, step * 10))
    expect(seen.filter((tab, step) => tab !== seen[step - 1])).toEqual(["home", "ask", "do", "chat"])
    expect(rowOf(list, "home")).toBe(0)
    expect(list[rowOf(list, "do")]?.title).toBe("动手")
    expect(list[rowOf(list, "chat")]?.title).toBe("聊天")
  }
})

test("a tab that was clicked stays lit, even when its group is one row", () => {
  const list = rows(sections(usual))
  for (const tab of ["home", "ask", "do", "chat"] as const) expect(tabAt(list, tops(list)[rowOf(list, tab)]! - size.panelPad)).toBe(tab)
})

test("a tab scrolls past its group first, so that the group lands at the top", () => {
  const list = rows(sections(usual))
  expect(pastOf(list, rowOf(list, "ask"))).toBeGreaterThan(rowOf(list, "ask"))
  expect(pastOf(list, rowOf(list, "chat"))).toBe(list.length - 1)
})

test("a hidden sticker still shows in an old message, never in the picker", () => {
  expect(find("无语（旧）")?.name).toBe("speechless")
  expect(slots({ 0: "speechless" }, {})).toEqual(usual)
})
