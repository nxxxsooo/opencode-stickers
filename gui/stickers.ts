import { font, size, text } from "./panel-tokens.ts"

export type Sticker = { name: string; word: string; group: "decide" | "ask" | "do" | "chat" | "folded" | "hidden"; meaning?: string; detail?: string; about?: "question" | "presence" | "reply" }

/** In picker order, eight to a row. Four groups: decide, ask, do, chat. Hidden ones are out of the picker but still show in old messages. Folded ones wait under 更多. One with a meaning asks for a job, unless about says it asks for an explanation or advice, says whether the user is around, or is a reply. The meaning shows in the picker and tells the assistant what to do; detail replaces it for the assistant where it needs more. Files: images/<name>.gif, copied in by sync.mjs. */
export const stickers: Sticker[] = [
  { name: "ok", word: "OK", group: "decide", meaning: "同意，按你刚说的做" },
  { name: "approve", word: "可以", group: "decide", meaning: "批准，直接动手" },
  { name: "thisone", word: "这个好", group: "decide", meaning: "就用刚给的这版，接着往下做", detail: "就用刚给的这版接着做；如果并排给了几个、分不清是哪个，先用一句话问" },
  { name: "continue", word: "继续", group: "decide", meaning: "接着做，不用停" },
  { name: "now", word: "现在就干", group: "decide", meaning: "别等以后，现在就开始，一口气做完", detail: "刚说到的事里，原本打算以后再做、排在后面或分几期的，现在就开始，一口气做完，不再排期。真卡在别人、时间或条件上的，说清卡在哪，其余照做。发消息、花钱、删东西和发布照旧等我确认。分不清是哪件，先用一句话问" },
  { name: "next", word: "下一件", group: "decide", meaning: "这件先到这，接着做清单里的下一件", detail: "手上这件先到这，没收尾的用一句话记下；接着做清单里或之前说过、还没做的下一件，先说一句是哪件，再动手。等我确认的事不算批准。分不清先做哪件，用一句话问；没有剩下的就直说，别自己找活" },
  { name: "mydone", word: "我弄好了", group: "decide", meaning: "我这边做完了，你去查，然后接着做", detail: "我这边做完了，你先去核实，再接着做" },
  { name: "settled", word: "定了", group: "decide", about: "reply", meaning: "就按这个，不再改" },
  { name: "fornow", word: "先这样", group: "decide", meaning: "现在这样就可以，剩下的探索先搁置", detail: "现在这样就可以，以这版为准。剩下的探索、备选和优化先搁置，不再往下做；用一句话记下搁置了哪些，以后想捡再捡。已经做的留着，不删；这版本身还差的收尾照常做完" },
  { name: "sudo", word: "sudo", group: "decide", meaning: "只批准你刚列出的那条命令，用一次就失效" },
  { name: "add", word: "加上", group: "decide", meaning: "把刚说的这个加进去，直接动手", detail: "把刚说到的这一项加进正在做的东西里，直接动手，原来的照旧；分不清是哪一项，先用一句话问" },
  { name: "hurry", word: "快一点", group: "decide", meaning: "先交一版能用的，省掉可做可不做的", detail: "加快手上这件事：省掉可做可不做的检查和说明，能并行的并行，先交一版能用的。必须的测试和该我确认的照旧，不为了快而跳过" },
  { name: "another", word: "换一个", group: "decide", meaning: "这版不要，换个思路再出一版", detail: "这版不要，换个思路再出一版，不是把同一步重跑" },
  { name: "variants", word: "多做几个", group: "decide", meaning: "方向可以，再出几版并排给我挑", detail: "方向可以，再出几版不一样的，并排给我挑" },
  { name: "previous", word: "上一个好", group: "decide", meaning: "回到上一版接着做，这版存档不删" },
  { name: "retry", word: "重试", group: "decide", meaning: "刚才失败的那一步再来一次" },
  { name: "restart", word: "重启", group: "decide", meaning: "只重启刚说到的那个东西" },
  { name: "nevermind", word: "不用了", group: "decide", meaning: "刚说的那件事不用做了，其他照旧" },
  { name: "drop", word: "放弃", group: "decide", meaning: "这个方向不做了，停下；已做的留着，别删" },
  { name: "status", word: "进度", group: "ask", meaning: "现在到哪了，简短说说，不用停" },
  { name: "summary", word: "总结", group: "ask", about: "question", meaning: "做成了什么、为什么这么做、还剩什么要我定", detail: "把这件事总结给我听：先说结果，再说原本要解决什么、做了什么、为什么这么做，最后说还剩什么、哪些要我定。按意思归类，不按时间流水账，一屏以内，让没跟过程的人也能看懂。没做完的直说，没核实的标出来。只讲，不改东西，手上的活照旧" },
  { name: "outlook", word: "展望", group: "ask", about: "question", meaning: "往后会怎样：预期结果、时间和变数", detail: "讲讲往后：刚说到的事照现在这样走下去，预期会有什么结果，大概什么时候能看到，哪些情况会让结果变样，到时候看什么来判断有没有达到预期。有依据的和猜的分开说，没依据的不编数字。只讲，不改东西，手上的活照旧" },
  { name: "show", word: "给我看", group: "ask", meaning: "打开给我看，指出在哪", detail: "别光说，打开真东西给我看，按刚才在聊什么来选：问长什么样，就把网页、HTML 或文件在右边打开，没有页面就截图；要演示，就在页面上慢慢操作一遍；说没看到、在哪儿，就打开到那个位置圈出来。只看，不改东西" },
  { name: "readback", word: "回读", group: "ask", meaning: "把写好或发出的东西读回来，逐项核对" },
  { name: "restate", word: "复述", group: "ask", meaning: "用自己的话简短重复我的意思，对上了再动手", detail: "先别动手，用你自己的话把我的意思简洁地复述一遍，确认我们理解一致：我想要什么，要解决什么问题，有哪些要求和限制。同一条消息里带了文字就复述那段，没带就复述我最近说的那件事。抓重点，几句话说完，别照抄原话，也别漏掉我提的要求；你自己推断的、拿不准的单独标出来。说完停下，等我说对了再动手；手上别的活照旧" },
  { name: "what", word: "？", group: "ask", meaning: "没看懂。先停下，讲清楚现在在做什么，等我回话" },
  { name: "eli5", word: "说人话", group: "ask", meaning: "用大白话把刚才的回复重讲一遍，同 /eli5" },
  { name: "advise", word: "怎么办", group: "ask", about: "question", meaning: "给个推荐做法和理由，我点头再动手", detail: "给我出主意：第一句先说推荐做法，再讲理由，然后列一两个备选和各自的代价。只出主意，等我点头再动手" },
  { name: "why", word: "为什么", group: "ask", about: "question", meaning: "讲刚才那个结论或做法的理由", detail: "讲刚才那个结论或做法的理由，以及没选别的的原因" },
  { name: "how", word: "讲原理", group: "ask", about: "question", meaning: "讲刚说到的东西怎么运作，配个例子", detail: "讲刚说到的东西是怎么运作的，配一个具体例子" },
  { name: "walk", word: "过一遍", group: "ask", about: "question", meaning: "从头到尾按顺序走一遍，配流程图", detail: "把刚说的事从头到尾按顺序走一遍，配流程图" },
  { name: "teach", word: "教我", group: "ask", about: "question", meaning: "一步步带我学会，等我跟上再往下", detail: "一步步教会我，一次一步，等我跟上再往下" },
  { name: "commit", word: "提交", group: "do", meaning: "把这次的改动存好，同步，推上去；不开 PR，不上线", detail: "把这个会话做的改动提交好，跟远端同步，再推上去，不同的事分成几条，每条一句话说明。密钥和临时文件不提交。推主线会自动上线的项目，改推到分支，并说一声。停在推送：不开 PR，不合并，不发版。做完说清提交了什么，还剩什么没提交、为什么" },
  { name: "pr", word: "提 PR", group: "do", meaning: "提交、推送、开 PR 写清楚，停下等我看，不合并", detail: "只提交这次的改动，别的没提交的内容不动；提交说明一句话讲清改了什么。推上去开一个 PR，写明改了什么、为什么改、怎么验证的；在主线上时先开分支。等检查跑完，把链接和结果给我，停在这里：不合并，不发版" },
  { name: "merge", word: "合并", group: "do", meaning: "检查过了就把 PR 合进主线，收掉分支；不发版", detail: "把刚说到的 PR 合进主线：先看检查和评审意见，没过的先修好；跟主线有冲突就解决，拿不准该留哪边的问我。还没开 PR 的先开一个。合完收掉用过的分支和 worktree，更新本机的主线，停在这里：不发版，不另外部署。合并会自动上线的项目，合之前说一声，合完打开线上核对。有好几个 PR、分不清是哪个，先用一句话问" },
  { name: "ship", word: "发", group: "do", meaning: "发布或发送刚做好的东西；代码走全套，同 /ship", detail: "把刚做好的东西发布或发送出去。是代码或项目改动时，同 /ship：加载 project skill，按它的 ship 流程走完全套（提交、PR、等检查、合并、有版本的就发版、更新本机安装、核对），中间不逐步问。是文章、消息、文件时，走对应的发布或发送流程，发送前该确认的照旧确认" },
  { name: "launch", word: "上线", group: "do", meaning: "网站部署到正式环境并核对，同 /ship", detail: "把刚说到的网站或服务部署到正式环境，同 /ship：加载 project skill，按它的 ship 流程走完全套，上线后打开线上页面核对；只管刚说的这一件" },
  { name: "promote", word: "宣传", group: "do", meaning: "写成对外的内容，按平台各一版，先给我看再发", detail: "把刚做好或刚说到的东西写成对外的内容：网站文章、项目介绍、公众号、视频号、抖音、小红书等。我点了平台就写那个，没点就先推荐一两个，说清理由；每个平台按它自己的写法各出一版，配好封面和图。写好给我看，停在这里：我说发才发布；没有自动发布流程的平台，备好文案和素材由我手动发" },
  { name: "decorate", word: "装修", group: "do", meaning: "把 README 或页面做漂亮，出几版给我挑", detail: "把刚说到的 GitHub README、landing 或项目介绍页做漂亮，要有设计、有个人风格：用我自己的标识、色板和人物，内容说清楚，不编功能。先出几版不一样的，并排给我挑，停在这里：不推送，不上线。客户或公司的项目用它自己的风格" },
  { name: "dev", word: "Dev 版", group: "do", meaning: "开个开发版给我试，不动我在用的" },
  { name: "install", word: "装", group: "do", meaning: "把刚做好或刚说到的装上" },
  { name: "worktree", word: "Worktree", group: "do", meaning: "开个 worktree 单独做，不动现在的目录", detail: "给刚说的这件事开一个独立的 git worktree 和分支，在里面做；现在的目录和没提交的改动都不动。位置和命名按项目自己的规矩来" },
  { name: "rebase", word: "Rebase", group: "do", meaning: "把当前分支接到最新主线上，解冲突，跑检查", detail: "先拉最新的主线，把当前分支 rebase 上去，解决冲突，再跑检查。有没提交的改动先保护好；冲突里拿不准该留哪边的，问我；需要强推时先说一声" },
  { name: "save", word: "保存", group: "do", meaning: "收尾存档，同 /save" },
  { name: "remember", word: "记住", group: "do", meaning: "把刚说的规则或事实记到该记的地方，同 /codify" },
  { name: "handoff", word: "交接", group: "do", meaning: "把讨论整理成能贴到别处的一段，同 /context" },
  { name: "delegate", word: "派活", group: "do", meaning: "把活分给其他 agent，同 /delegate" },
  { name: "tidy", word: "整理文件", group: "do", meaning: "把刚说到的文件归位、改好名；要删的先列给我", detail: "把刚说到的文件按目录规矩归位、改好名，修好受影响的链接。只管刚说到的这些；要删的先列清单给我，等我点头" },
  { name: "movechat", word: "对话迁移", group: "do", meaning: "把这个对话移到它该在的项目目录，接着做", detail: "把这个会话本身移到它的内容所属的项目目录，读那里的规则，再接着做。只移会话，不移文件；看不出该去哪个目录，就用一句话问" },
  { name: "received", word: "收到", group: "chat", about: "reply", meaning: "知道了，不用再做什么" },
  { name: "done", word: "完成", group: "chat", about: "reply", meaning: "这件事结束了" },
  { name: "thatsit", word: "就这样", group: "chat" },
  { name: "hold", word: "让我想想", group: "chat", about: "reply", meaning: "先别动，等我回复" },
  { name: "thanks", word: "谢谢", group: "chat", about: "reply", meaning: "谢谢" },
  { name: "yourcall", word: "你自己来", group: "chat", about: "presence", meaning: "我离开一会，小事按推荐的选，记下来" },
  { name: "meeting", word: "开会去", group: "chat", about: "presence", meaning: "接着做，别弹窗出声；要我定的攒着" },
  { name: "sleep", word: "去睡了", group: "chat", about: "presence", meaning: "能做的都做完，早上给我一份结果" },
  { name: "back", word: "我回来了", group: "chat", about: "presence", meaning: "说说我走后做了什么、哪些等我定", detail: "说说我走后做了什么、现在到哪了、哪些等我定" },
  { name: "like", word: "点赞", group: "chat", about: "reply", meaning: "做得好" },
  { name: "great", word: "真棒", group: "chat" },
  { name: "jiayou", word: "加油", group: "chat", about: "reply", meaning: "鼓励一下" },
  { name: "expect", word: "期待", group: "chat", about: "reply", meaning: "很期待，等着看结果" },
  { name: "six", word: "666", group: "chat" },
  { name: "niubi", word: "牛逼", group: "chat" },
  { name: "offwork", word: "下班", group: "chat" },
  { name: "flower", word: "小红花", group: "chat" },
  { name: "laughcry", word: "笑哭", group: "chat" },
  { name: "doge", word: "狗头", group: "chat" },
  { name: "wordless", word: "无语", group: "chat" },
  { name: "dizzy", word: "晕", group: "chat" },
  { name: "crying", word: "大哭", group: "chat" },
  { name: "get", word: "GET", group: "folded", about: "reply", meaning: "看懂了，学到了" },
  { name: "plusone", word: "+1", group: "folded" },
  { name: "fine", word: "好的", group: "folded" },
  { name: "heihei", word: "嘿嘿", group: "folded" },
  { name: "trophy", word: "冠军", group: "folded" },
  { name: "cool", word: "酷", group: "folded" },
  { name: "adore", word: "爱慕", group: "folded" },
  { name: "shy", word: "害羞", group: "folded" },
  { name: "surprised", word: "惊喜", group: "folded" },
  { name: "shocked", word: "震惊", group: "folded" },
  { name: "thinking", word: "思考", group: "folded" },
  { name: "sleepy", word: "困", group: "folded" },
  { name: "pleading", word: "可怜", group: "folded" },
  { name: "angry", word: "生气", group: "folded" },
  { name: "speechless", word: "无语（旧）", group: "hidden" },
]

export type Tab = (typeof text.tabs)[number][0]
export type Section = { id: Exclude<Sticker["group"], "hidden"> | "common" | "found"; title: string; items: Sticker[] }

export const src = (name: string) => `images/${name}.gif`

export function find(code: string): Sticker | undefined {
  const word = code.trim().toLowerCase()
  return stickers.find(sticker => sticker.name === word || sticker.word.toLowerCase() === word)
}

export const fence = (word: string) => `\`\`\`sticker\n${word}\n\`\`\``

/** The sticker as typed at the caret: on lines of its own, with a fresh line to go on typing. */
export function inline(text: string, caret: number, word: string) {
  const before = text.slice(0, caret)
  return `${before && !before.endsWith("\n") ? "\n" : ""}${fence(word)}${text.slice(caret).startsWith("\n") ? "" : "\n"}`
}

/** Where a line of the draft starts and stops. */
export type Line = { start: number; stop: number }

/** How often each sticker was sent from here, by name. */
export type Used = Record<string, number>
/** The stickers the user put in a slot of 常用, by slot. */
export type Pins = Record<number, string>

/** What 常用 starts with. They count as used a few times already, so that one click on another does not push them out. */
export const usual = ["ok", "approve", "thisone", "status", "readback", "ship", "launch", "save"]
const HEAD_START = 10

/** The one row of 常用: a pinned sticker stays in its slot, the most used fill the others. */
export function slots(pins: Pins, used: Used): string[] {
  const shown = stickers.filter(({ group }) => group !== "hidden").map(({ name }) => name)
  const pinned = Object.values(pins)
  const count = (name: string) => (used[name] ?? 0) + (usual.includes(name) ? HEAD_START : 0)
  const rest = [...new Set([...usual, ...shown])].filter(name => shown.includes(name) && !pinned.includes(name)).sort((a, b) => count(b) - count(a))
  return Array.from({ length: size.columns }, (_, slot) => shown.includes(pins[slot] ?? "") ? pins[slot]! : rest.shift()!)
}

export const unpin = (pins: Pins, name: string): Pins => Object.fromEntries(Object.entries(pins).filter(([, pinned]) => pinned !== name))

/** Puts a sticker in a slot for good: its own by default, or the last free one. A sticker pinned there already takes the slot it came from, or a free one. */
export function pin(pins: Pins, common: string[], name: string, slot?: number): Pins {
  const next = unpin(pins, name)
  const from = common.indexOf(name)
  const free = common.findLastIndex((_, index) => !next[index] && index !== slot)
  const to = slot ?? (from >= 0 ? from : free >= 0 ? free : common.length - 1)
  const moved = next[to]
  const aside = from >= 0 ? from : free
  if (moved && aside >= 0) next[aside] = moved
  next[to] = name
  return next
}

/** Everything the picker scrolls through, top to bottom. A common one leaves its group. */
export function sections(common: string[]): Section[] {
  const items = common.flatMap(name => find(name) ?? [])
  return [{ id: "common", title: text.common, items }, ...text.groups.map(([id, title]) => ({
    id, title, items: stickers.filter(sticker => sticker.group === id && !items.includes(sticker)),
  }))].filter(({ items }) => items.length) as Section[]
}

/** One line of the picker; the first of a section carries its title. */
export type Row = Omit<Section, "title"> & { title?: string }

export const rows = (list: Row[]): Row[] => list.flatMap(({ id, title, items }) =>
  Array.from({ length: Math.ceil(items.length / size.columns) }, (_, line) => ({
    id, title: line ? undefined : title, items: items.slice(line * size.columns, (line + 1) * size.columns),
  })))

const tabOf = (id: Section["id"]): Tab => id === "ask" || id === "do" ? id : id === "chat" || id === "folded" ? "chat" : "home"

const signHeight = (index: number) => (index ? size.signTop : 0) + size.signPadY * 2 + font.heading.lineHeight + size.signBottom

/** Where each row starts, from the top of the list. */
export const tops = (list: Row[]) => {
  let top: number = size.panelPad
  return list.map(({ title }, index) => {
    const start = top
    top += size.row + (title ? signHeight(index) : 0)
    return start
  })
}

/** The slot of 常用 that a sticker dragged this far from its place is over. */
export function slotAt(list: Row[], index: number, column: number, x: number, y: number): number | undefined {
  const starts = tops(list)
  const top = (row: number) => starts[row]! + (list[row]!.title ? signHeight(row) : 0)
  const slot = Math.round(column + x / size.cell)
  return slot >= 0 && slot < size.columns && Math.abs(top(index) + y - top(0)) <= size.row / 2 ? slot : undefined
}

/** The tab for a scroll offset: the group one row down. Lower than that, a group of one row would light the next tab. */
export const tabAt = (list: Row[], offset: number): Tab =>
  tabOf(list[tops(list).findLastIndex(top => top <= offset + size.row)]?.id ?? "decide")

export const rowOf = (list: Row[], tab: Tab) => list.findIndex(({ id }) => tabOf(id) === tab)

/** The row to show first so that `index` ends up at the top: the list scrolls only as far as a row needs to come into view. */
export const pastOf = (list: Row[], index: number) => {
  const starts = tops(list)
  const past = starts.findIndex(top => top >= starts[index]! + size.scrollMax)
  return past < 0 ? list.length - 1 : past
}
