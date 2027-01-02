import { stickers, type Line, type Sticker, type Used } from "./stickers.ts"

/** What else a sticker answers to, by name: its pinyin, a syllable at a time, then other ways to say it. */
const spoken: Record<string, [pinyin: string, ...others: string[]]> = {
  ok: ["", "好", "行", "同意", "go"],
  approve: ["ke yi", "批准", "yes"],
  thisone: ["zhe ge hao", "选这个"],
  continue: ["ji xu", "continue", "go on", "接着"],
  now: ["xian zai jiu gan", "now", "马上", "开干"],
  next: ["xia yi jian", "next"],
  mydone: ["wo nong hao le", "i did", "弄好了"],
  settled: ["ding le", "final"],
  fornow: ["xian zhe yang", "for now", "park", "搁置"],
  sudo: ["", "授权"],
  add: ["jia shang", "add"],
  hurry: ["kuai yi dian", "hurry", "fast"],
  another: ["huan yi ge", "another"],
  variants: ["duo zuo ji ge", "variants", "options"],
  previous: ["shang yi ge hao", "previous", "back to"],
  retry: ["chong shi", "retry", "again", "再来一次"],
  restart: ["chong qi", "restart"],
  nevermind: ["bu yong le", "nevermind", "算了"],
  drop: ["fang qi", "drop", "stop", "停"],
  status: ["jin du", "status", "eta", "到哪了"],
  summary: ["zong jie", "summary", "recap", "status", "汇报"],
  outlook: ["zhan wang", "outlook", "forecast", "未来", "预期", "以后呢"],
  show: ["gei wo kan", "show", "打开看看"],
  readback: ["hui du", "check", "recheck", "readback", "检查"],
  restate: ["fu shu", "restate", "in your own words", "重复一遍", "理解一致"],
  what: ["", "what", "没看懂", "wenhao"],
  eli5: ["shuo ren hua", "eli5"],
  advise: ["zen me ban", "advise", "ideas", "建议"],
  why: ["wei shen me", "why"],
  how: ["jiang yuan li", "how"],
  walk: ["guo yi bian", "walk"],
  teach: ["jiao wo", "teach"],
  commit: ["ti jiao", "commit", "push"],
  pr: ["ti pr", "pull request"],
  merge: ["he bing", "merge", "合进去"],
  ship: ["fa", "ship", "release", "publish", "发布"],
  launch: ["shang xian", "deploy", "launch", "部署"],
  promote: ["xuan chuan", "promote"],
  decorate: ["zhuang xiu", "decorate"],
  dev: ["dev ban", "开发版"],
  install: ["zhuang", "install", "安装"],
  worktree: ["", "工作树"],
  rebase: ["", "变基"],
  save: ["bao cun", "save", "存档"],
  remember: ["ji zhu", "remember"],
  handoff: ["jiao jie", "handoff", "context"],
  delegate: ["pai huo", "delegate"],
  tidy: ["zheng li wen jian", "tidy"],
  movechat: ["dui hua qian yi", "move"],
  received: ["shou dao", "roger", "知道了"],
  done: ["wan cheng", "done", "finished"],
  thatsit: ["jiu zhe yang", "that's it"],
  hold: ["rang wo xiang xiang", "wait", "等等"],
  thanks: ["xie xie", "thanks", "thx"],
  yourcall: ["ni zi ji lai", "your call"],
  meeting: ["kai hui qu", "meeting"],
  sleep: ["qu shui le", "sleep", "晚安"],
  back: ["wo hui lai le", "back"],
  like: ["dian zan", "like", "赞"],
  great: ["zhen bang", "great", "nice"],
  jiayou: ["jia you"],
  expect: ["qi dai", "can't wait", "looking forward", "盼着"],
  six: ["", "liu", "六"],
  niubi: ["niu bi", "nb"],
  offwork: ["xia ban"],
  flower: ["xiao hong hua"],
  laughcry: ["xiao ku", "lol", "haha", "哈哈"],
  doge: ["gou tou", "doge"],
  wordless: ["wu yu"],
  dizzy: ["yun"],
  crying: ["da ku", "cry"],
  get: ["", "got it", "学到了"],
  plusone: ["", "jia yi"],
  fine: ["hao de", "fine", "嗯"],
  heihei: ["hei hei"],
  trophy: ["guan jun"],
  cool: ["ku", "cool"],
  adore: ["ai mu", "love"],
  shy: ["hai xiu"],
  surprised: ["jing xi", "wow"],
  shocked: ["zhen jing"],
  thinking: ["si kao", "hmm"],
  sleepy: ["kun"],
  pleading: ["ke lian", "please"],
  angry: ["sheng qi"],
}

const entries = stickers.filter(({ group }) => group !== "hidden").map(sticker => {
  const [pinyin = "", ...others] = spoken[sticker.name] ?? []
  return {
    sticker, others, word: sticker.word.toLowerCase(), meaning: sticker.meaning?.toLowerCase() ?? "",
    pinyin: pinyin.replaceAll(" ", ""), initials: pinyin.split(" ").map(syllable => syllable[0] ?? "").join(""),
  }
})

/** How well a sticker fits, 0 the best. One letter says too little for anything but a word that starts with it. */
function fit({ word, pinyin, initials, others, meaning }: (typeof entries)[number], query: string) {
  const long = query.length > 1
  if (word === query || pinyin === query || others.includes(query)) return 0
  if (word.startsWith(query) || (long && initials === query)) return 1
  if (long && [pinyin, initials, ...others].some(said => said.startsWith(query))) return 2
  if (word.includes(query)) return 3
  return long && meaning.includes(query) ? 4 : undefined
}

/** Best fit first, then the most used. `meanings` looks in what they tell the assistant too. */
export function search(query: string, used: Used, meanings: boolean): Sticker[] {
  const wanted = query.trim().toLowerCase()
  if (!wanted) return []
  return entries.flatMap(entry => {
    const rank = fit(entry, wanted)
    return rank === undefined || (rank === 4 && !meanings) ? [] : [{ rank, sticker: entry.sticker }]
  }).sort((a, b) => a.rank - b.rank || (used[b.sticker.name] ?? 0) - (used[a.sticker.name] ?? 0)).map(({ sticker }) => sticker)
}

const says = (sticker: Sticker, query: string) => entries.some(entry => entry.sticker === sticker && fit(entry, query.toLowerCase()) === 0)

const HINTS = 4
const SHORT = 8

/** The line the caret is on, when the draft has more than that line; none inside a code block, where a sticker already sits. */
export function lineAt(draft: string, caret: number): Line | undefined {
  if (!draft.trim().includes("\n")) return
  const start = draft.slice(0, caret).lastIndexOf("\n") + 1
  const end = draft.indexOf("\n", caret)
  const stop = end < 0 ? draft.length : end
  const fences = draft.slice(0, start).match(/^\s*```/gm)?.length ?? 0
  return fences % 2 ? undefined : { start, stop }
}

/** The stickers for a whole draft of a few characters, or for a line of its own in a longer one. Such a line has to say the sticker in full: most lines only start like one. */
export function suggest(draft: string, used: Used, caret = draft.length): Sticker[] {
  const line = lineAt(draft, caret)
  const typed = (line ? draft.slice(line.start, line.stop) : draft).trim()
  if (typed.length > SHORT || typed.includes("\n") || /^[a-z0-9]$/i.test(typed)) return []
  const said = typed.replace(/[吧了啊。.!！]+$/, "") || typed
  return search(said, used, false).filter(sticker => !line || says(sticker, said)).slice(0, HINTS)
}
