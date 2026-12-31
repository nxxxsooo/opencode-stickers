import { expect, test } from "bun:test"
import { fence, find, stickers } from "../gui/stickers.ts"
import { instruction, meanings } from "../src/instruction.ts"

test("finds a sticker by word or file name", () => {
  expect(find(" 收到\n")?.[0]).toBe("received")
  expect(find("Doge")?.[1]).toBe("狗头")
  expect(find("dev 版")?.[0]).toBe("dev")
  expect(find("？")?.[0]).toBe("what")
  expect(find("不客气")).toBeUndefined()
})

test("no two stickers answer to the same word", () => {
  const words = stickers.flatMap(([name, word]) => [...new Set([name, word.toLowerCase()])])
  expect(new Set(words).size).toBe(words.length)
})

test("the instruction explains the tool and talk stickers and offers the assistant the others", () => {
  expect(instruction).toContain(fence("收到"))
  for (const [name, word, layer] of stickers) if (layer === "tool" || layer === "talk") expect(instruction).toContain(`- ${word}：${meanings[name as keyof typeof meanings]}`)
  const offered = instruction.match(/^Words: (.*)$/m)![1]!.split("、")
  for (const word of ["OK", "收到", "狗头", "真棒"]) expect(offered).toContain(word)
  for (const word of ["sudo", "发", "无语（旧）"]) expect(offered).not.toContain(word)
})
