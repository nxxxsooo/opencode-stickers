import { expect, test } from "bun:test"
import { fence, find, stickers } from "../gui/stickers.ts"
import { instruction } from "../src/instruction.ts"

test("finds a sticker by meaning or file name", () => {
  expect(find(" 收到\n")?.[0]).toBe("received")
  expect(find("Doge")?.[1]).toBe("狗头")
  expect(find("ok")?.[1]).toBe("OK")
  expect(find("不客气")).toBeUndefined()
})

test("the instruction offers every sticker in the form the desktop draws", () => {
  expect(instruction).toContain(fence("收到"))
  for (const [, meaning] of stickers) expect(instruction).toContain(meaning)
})
