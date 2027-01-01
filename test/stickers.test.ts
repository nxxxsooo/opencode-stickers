import { expect, test } from "bun:test"
import { fence, find, inline, pastOf, rowOf, rows, sections, stickers, tabAt, toggled } from "../gui/stickers.ts"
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

test("the instruction explains the tool and talk stickers and offers the assistant the others", () => {
  expect(instruction).toContain(fence("收到"))
  for (const { word, layer, meaning, detail } of stickers) if (layer === "tool" || layer === "talk" || meaning) {
    expect(meaning).toBeTruthy()
    expect(instruction).toContain(`- ${word}：${detail ?? meaning}`)
  }
  const offered = instruction.match(/^Words: (.*)$/m)![1]!.split("、")
  for (const word of ["OK", "收到", "GET", "狗头", "真棒"]) expect(offered).toContain(word)
  for (const word of ["sudo", "发", "上线", "给我看", "交接", "记住", "怎么办", "为什么", "去睡了", "我回来了", "加上", "快一点", "提交", "下一件", "无语（旧）"]) expect(offered).not.toContain(word)
})

test("each sticker is explained under the heading that says how to take it", () => {
  const [asks, replies, questions] = ["These ask you to do something", "These are replies", "These ask you to explain"].map(start => instruction.split("\n\n").find(part => part.startsWith(start))!)
  for (const word of ["给我看", "交接", "记住", "加上", "快一点", "提 PR", "宣传", "装修", "提交", "下一件"]) expect(asks).toContain(`- ${word}：`)
  for (const word of ["收到", "GET"]) expect(replies).toContain(`- ${word}：`)
  for (const word of ["怎么办", "为什么"]) expect(questions).toContain(`- ${word}：`)
  expect(asks).not.toContain("- GET：")
  expect(replies).not.toContain("- 加上：")
})

test("the repository stickers share one rule for a messy state, and each stops where it says", () => {
  const rule = instruction.split("\n\n").find(part => part.startsWith("提交, 提 PR, 发 and 上线"))!
  for (const word of ["提交", "提 PR", "发", "上线"]) expect(instruction).toContain(`- ${word}：`)
  for (const part of ["commit them first, without asking", "提交 ends at the push", "Never throw changes away", "in plain words"]) expect(rule).toContain(part)
})

test("the picker leads with the starred ones in the order they were added", () => {
  expect(sections([]).map(({ id }) => id)).toEqual(["tool", "talk", "mood", "folded"])
  const stars = ["doge", "gone", "save"].reduce(toggled, [] as string[])
  const [starred, tool] = sections(stars)
  expect(starred?.items.map(({ name }) => name)).toEqual(["doge", "save"])
  expect(tool?.title).toBe("工具")
  expect(toggled(stars, "doge")).toEqual(["gone", "save"])
})

test("one list holds every sticker once, eight to a row", () => {
  const list = rows([])
  expect(list.flatMap(({ items }) => items)).toEqual(stickers.filter(({ layer }) => layer !== "hidden"))
  expect(Math.max(...list.map(({ items }) => items.length))).toBe(8)
  expect(list.flatMap(({ title }) => title ?? [])).toEqual(["工具", "沟通", "情绪", "更多"])
})

test("the tab follows the scroll, down to the short groups at the end", () => {
  for (const stars of [[], ["doge", "save"]]) {
    const list = rows(stars)
    const seen = Array.from({ length: 200 }, (_, step) => tabAt(list, step * 10))
    expect(seen.filter((tab, step) => tab !== seen[step - 1])).toEqual(["home", "talk", "mood"])
    expect(rowOf(list, "home")).toBe(0)
    expect(list[rowOf(list, "talk")]?.title).toBe("沟通")
    expect(list[rowOf(list, "mood")]?.title).toBe("情绪")
  }
})

test("a tab scrolls past its group first, so that the group lands at the top", () => {
  const list = rows([])
  expect(pastOf(list, 0)).toBeGreaterThan(rowOf(list, "talk"))
  expect(pastOf(list, rowOf(list, "mood"))).toBe(list.length - 1)
})

test("a hidden sticker still shows in an old message, never in the picker", () => {
  expect(find("无语（旧）")?.name).toBe("speechless")
  expect(sections(["speechless"]).map(({ id }) => id)).not.toContain("starred")
})
