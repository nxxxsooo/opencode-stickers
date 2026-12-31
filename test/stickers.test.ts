import { expect, test } from "bun:test"
import { fence, find, sections, stickers, toggled } from "../gui/stickers.ts"
import { instruction } from "../src/instruction.ts"

test("finds a sticker by word or file name", () => {
  expect(find(" 收到\n")?.name).toBe("received")
  expect(find("Doge")?.word).toBe("狗头")
  expect(find("dev 版")?.name).toBe("dev")
  expect(find("？")?.name).toBe("what")
  expect(find("不客气")).toBeUndefined()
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
  for (const word of ["sudo", "发", "上线", "给我看", "交接", "记住", "怎么办", "为什么", "去睡了", "我回来了", "无语（旧）"]) expect(offered).not.toContain(word)
})

test("each sticker is explained under the heading that says how to take it", () => {
  const [asks, replies, questions] = ["These ask you to do something", "These are replies", "These ask you to explain"].map(start => instruction.split("\n\n").find(part => part.startsWith(start))!)
  for (const word of ["给我看", "交接", "记住"]) expect(asks).toContain(`- ${word}：`)
  for (const word of ["收到", "GET"]) expect(replies).toContain(`- ${word}：`)
  for (const word of ["怎么办", "为什么"]) expect(questions).toContain(`- ${word}：`)
  expect(asks).not.toContain("- GET：")
})

test("home leads with the starred ones in the order they were added", () => {
  expect(sections("home", []).map(({ id, title }) => [id, title])).toEqual([["tool", "工具"]])
  const stars = ["doge", "gone", "save"].reduce(toggled, [] as string[])
  const [starred, tool] = sections("home", stars)
  expect(starred?.items.map(({ name }) => name)).toEqual(["doge", "save"])
  expect(tool?.title).toBe("工具")
  expect(toggled(stars, "doge")).toEqual(["gone", "save"])
})

test("all shows every sticker once", () => {
  expect(sections("all", ["doge"]).flatMap(({ items }) => items)).toEqual(stickers)
})
