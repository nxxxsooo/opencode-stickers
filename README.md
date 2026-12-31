<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://cdn.jsdelivr.net/gh/nxxxsooo/opencode-stickers@72a1c04e1aab3301cd97cd4fc558f9e975b95cfb/docs/readme-dark.png">
    <img src="https://cdn.jsdelivr.net/gh/nxxxsooo/opencode-stickers@72a1c04e1aab3301cd97cd4fc558f9e975b95cfb/docs/readme-light.png" alt="opencode-stickers: send your coding agent a sticker, and it does what the sticker says. Below, seven stickers of a round character in a blue knitted hat and black glasses" width="100%">
  </picture>
</p>

# OpenCode Stickers

English · [简体中文](README.zh-CN.md)

Send your coding agent a sticker, and it does what the sticker says. It sends stickers back.

72 animated stickers for the OpenCode desktop app, starring the character from [mjshao.fun](https://mjshao.fun/identity). The words on them are Chinese.

[Install](#install) · [What they do](#what) · [Everyday use](#use) · [Privacy](#privacy) · [Change them](#change)

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://cdn.jsdelivr.net/gh/nxxxsooo/opencode-stickers@aa1362cc0eab94cce353d94eae868b0d142201b3/docs/picker-dark.png">
    <img src="https://cdn.jsdelivr.net/gh/nxxxsooo/opencode-stickers@aa1362cc0eab94cce353d94eae868b0d142201b3/docs/picker-light.png" alt="The sticker picker: rows of a round character in a blue knitted hat and black glasses, most of them holding a sign with a Chinese word, under the headings for tools and talk" width="720">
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

<a id="what"></a>

## What they do

<p align="center">
  <img src="https://cdn.jsdelivr.net/gh/nxxxsooo/opencode-stickers@9931e0ff53e32f94da41cbc20a26fe39ce578230/docs/chat.png" alt="A conversation: the user sends a thank-you sticker, the assistant answers in one line and adds a sticker in sunglasses that says it is time to go home" width="640">
</p>

| Group | Examples | What the agent does |
|---|---|---|
| 工具 Tools | 继续 go on, 重试 retry, 换一个 try another idea, 上线 deploy | Does it, for whatever you were just talking about |
| 沟通 Talk | 收到 got it, 让我想想 let me think | Takes it as a reply and answers briefly |
| | 为什么 why, 讲原理 how it works, 过一遍 walk me through, 教我 teach me, 怎么办 what should I do | Explains or advises properly and changes nothing |
| | 开会去 in a meeting, 去睡了 off to bed, 我回来了 I'm back | Carries on while you are away; publishing, spending, deleting and sending messages as you still wait for your yes |
| 情绪 Moods | 666, 狗头 doge, 大哭 crying | Answers in kind |

Every meaning is listed in [`gui/stickers.ts`](gui/stickers.ts). A few of them name the author's own commands, such as `/save` and `/delegate`; without those commands the agent goes by the words.

<a id="use"></a>

## Everyday use

- Point at a sticker to read what it tells the agent.
- Right-click a sticker to star it. Starred ones come first when the picker opens. 整理星标 stars several in a row.
- To send a sticker with text, type first: when the message box is not empty, a click puts the sticker in it, and both go out when you send. There it shows as a few lines of text. A new session that has not started yet works the same way.
- The panel takes its colours from your OpenCode theme. The pictures show [Daruma](https://github.com/nxxxsooo/opencode-themes#opencode-daruma), made for the same character.
- In the terminal a sticker shows as its word.

<a id="privacy"></a>

## Privacy

The conversation holds only the word, so no picture goes to the model. The plugin adds a short list of the meanings to the instructions of each main session. Stars stay on your computer. It asks for `server-write` because it needs that to send a sticker with one click.

<a id="change"></a>

## Change them

Clone the repository, run `bun install`, and add the folder's absolute path to `plugins` in `~/.config/opencode/opencode.jsonc` in place of the installed one.

1. Put a GIF in `gui/images/`, named after the sticker. `node sync.mjs <folder>` copies a whole folder in.
2. Add its line to `gui/stickers.ts`. `meaning` is the short text in the picker; `detail` replaces it for the agent where that needs more. `about` marks the ones that ask a question, say whether you are around, or are only a reply. The order is the order in the picker, eight to a row.
3. Run `bun test` and `bun run typecheck`, then `opencode reload`, and click **Enable** in the desktop app.

## License

[MIT](LICENSE)
