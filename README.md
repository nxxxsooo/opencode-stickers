<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://cdn.jsdelivr.net/gh/nxxxsooo/opencode-stickers@bb5e6c598443b5c0a8d3d960d47e082655e6b5b1/docs/readme-dark.png">
    <img src="https://cdn.jsdelivr.net/gh/nxxxsooo/opencode-stickers@bb5e6c598443b5c0a8d3d960d47e082655e6b5b1/docs/readme-light.png" alt="opencode-stickers: stop prompting, send a sticker. Below, seven stickers of a round character in a blue knitted hat and black glasses" width="100%">
  </picture>
</p>

# OpenCode Stickers

English · [简体中文](README.zh-CN.md)

**Stop prompting. Send a sticker.**<br>
One click and your agent gets to work. It sends one back when it's done.

83 animated stickers for the OpenCode desktop app, starring the character from [mjshao.fun](https://mjshao.fun/identity). The words on them are Chinese.

[Install](#install) · [Prompt library](#prompts) · [What they do](#what) · [Everyday use](#use) · [Privacy](#privacy) · [Change them](#change)

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://cdn.jsdelivr.net/gh/nxxxsooo/opencode-stickers@ed87f0b4461006b6d659e21070fcf20a7a44e02b/tune-en-dark.webp">
    <img src="https://cdn.jsdelivr.net/gh/nxxxsooo/opencode-stickers@ed87f0b4461006b6d659e21070fcf20a7a44e02b/tune-en-light.webp" alt="Four rounds: a question with a sticker asking for advice, a yes, a request for more versions, and a pick; the agent answers with a done sticker" width="800">
  </picture>
</p>

<a id="install"></a>

## Install

You need the OpenCode desktop app and OpenCode 2.7. It is made and tried on a Mac; Windows and Linux are untried. The stickers take about 24 MB.

1. Add the plugin:

   ```sh
   opencode plugin add github:nxxxsooo/opencode-stickers
   ```

2. Quit the desktop app fully and open it again. Click **Enable** when it asks about Stickers.
3. Open a session, press the sticker button in the message box and pick a sticker. With the message box empty, it is sent at once.

Update it with `opencode plugin update github:nxxxsooo/opencode-stickers` and remove it with `opencode plugin remove github:nxxxsooo/opencode-stickers`.

The plugin uses OpenCode's experimental desktop plugin API (contract 1.22), so an OpenCode update can break it.

<a id="prompts"></a>

## The new prompt library

[13 keys](https://openai.com/supply/co-lab/work-louder/) on the Codex keyboard? Not enough. Here is what my prompts look like: one sticker. Each has a prompt saved behind it:

| One click | What it tells the agent |
|:---:|---|
| <img src="https://cdn.jsdelivr.net/gh/nxxxsooo/opencode-stickers@918901d59d99574ec1c6a4c6200744005604658f/gui/images/ship.gif" width="72" alt="发, ship it"> | Publish what you just made. For code, go all the way: commit, open a PR, wait for the checks, merge, release, update the copy on this machine and verify, without asking at each step. |
| <img src="https://cdn.jsdelivr.net/gh/nxxxsooo/opencode-stickers@918901d59d99574ec1c6a4c6200744005604658f/gui/images/advise.gif" width="72" alt="怎么办, what should I do"> | Advise me: the recommendation first, then the reasons, then one or two other ways and what each costs. Wait for my yes. |
| <img src="https://cdn.jsdelivr.net/gh/nxxxsooo/opencode-stickers@918901d59d99574ec1c6a4c6200744005604658f/gui/images/variants.gif" width="72" alt="多做几个, more versions"> | Right direction. Make a few different versions and put them side by side for me to pick. |
| <img src="https://cdn.jsdelivr.net/gh/nxxxsooo/opencode-stickers@918901d59d99574ec1c6a4c6200744005604658f/gui/images/eli5.gif" width="72" alt="说人话, plain words"> | Say your last answer again in plain words. |
| <img src="https://cdn.jsdelivr.net/gh/nxxxsooo/opencode-stickers@918901d59d99574ec1c6a4c6200744005604658f/gui/images/sleep.gif" width="72" alt="去睡了, off to bed"> | Finish everything you can and give me the results in the morning. |

<a id="what"></a>

## What they do

| Group | Examples | What the agent does |
|---|---|---|
| 决定 Decide | OK, 可以 go ahead, 换一个 try another idea, 放弃 drop it | Gets going, does it differently, or stops |
| 提问 Ask | 进度 progress, 为什么 why, 怎么办 what should I do | Reports, explains or advises |
| 动手 Do | 提交 commit, 发 ship it, 上线 deploy, 保存 save | Does the job, as far as the sticker says |
| 聊天 Chat | 收到 got it, 666, 狗头 doge | Answers briefly, in kind |
| | 开会去 in a meeting, 去睡了 off to bed, 我回来了 I'm back | Carries on while you are away; publishing, spending, deleting and sending messages as you still wait for your yes |

Every meaning is listed in [`gui/stickers.ts`](gui/stickers.ts). A few of them name the author's own commands, such as `/save` and `/delegate`; without those commands the agent goes by the words.

From progress to published in a few clicks. To add something, type first, then pick a sticker, and both go out together.

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://cdn.jsdelivr.net/gh/nxxxsooo/opencode-stickers@ed87f0b4461006b6d659e21070fcf20a7a44e02b/ship-en-dark.webp">
    <img src="https://cdn.jsdelivr.net/gh/nxxxsooo/opencode-stickers@ed87f0b4461006b6d659e21070fcf20a7a44e02b/ship-en-light.webp" alt="Four rounds: progress, continue, publish and read back; the agent reports, writes, publishes and checks" width="800">
  </picture>
</p>

Say you are leaving. The agent carries on, and what needs your yes waits.

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://cdn.jsdelivr.net/gh/nxxxsooo/opencode-stickers@ed87f0b4461006b6d659e21070fcf20a7a44e02b/away-en-dark.webp">
    <img src="https://cdn.jsdelivr.net/gh/nxxxsooo/opencode-stickers@ed87f0b4461006b6d659e21070fcf20a7a44e02b/away-en-light.webp" alt="Three rounds: off to bed, back again, and put it online; the agent keeps working and reports" width="800">
  </picture>
</p>

<a id="use"></a>

## Everyday use

- Point at a sticker to read its name and what it tells the agent.
- Open the panel and type to search: the word, its pinyin or initials (`sx` finds 上线), some English (`deploy`), or the meaning. Enter sends the first one.
- The first row, 常用, holds the eight you send most. Drag a sticker into a slot and it stays there, marked with a dot; a right-click pins or unpins it too.
- Type a few characters in the message box, such as `ok` or `fa`, and the matching stickers show above it. A click or Tab sends one instead; Enter sends your text as always.
- In a longer message, a sticker word on a line of its own does the same, say `ok` under a quote: a click or Tab swaps that line for the sticker, and the rest stays.
- To send a sticker with text, type first: when the message box is not empty, a click puts the sticker in it, and both go out when you send. There it shows as a few lines of text. A new session that has not started yet works the same way.
- The panel takes its colours from your OpenCode theme. The pictures show Daruma Lime from [Daruma](https://github.com/nxxxsooo/opencode-themes#opencode-daruma), made for the same character.
- In the terminal a sticker shows as its word.

<a id="privacy"></a>

## Privacy

The conversation holds only the word, so no picture goes to the model. The plugin adds a short list of the meanings to the instructions of each main session. Your 常用 row and how often you send each sticker stay on your computer. It asks for `server-write` because it needs that to send a sticker with one click.

<a id="change"></a>

## Change them

Clone the repository, run `bun install`, and add the folder's absolute path to `plugins` in `~/.config/opencode/opencode.jsonc` in place of the installed one.

1. Put a GIF in `gui/images/`, named after the sticker. `node sync.mjs <folder>` copies a whole folder in.
2. Add its line to `gui/stickers.ts`. `meaning` is the short text in the picker; `detail` replaces it for the agent where that needs more. `about` marks the ones that ask a question, say whether you are around, or are only a reply. The order is the order in the picker, eight to a row. Its pinyin and other names for the search go in `gui/search.ts`.
3. Run `bun test` and `bun run typecheck`, then `opencode reload`, and click **Enable** in the desktop app.

## License

[MIT](LICENSE)
