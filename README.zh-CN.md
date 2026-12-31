<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://cdn.jsdelivr.net/gh/nxxxsooo/opencode-stickers@53e337ee05b7d7396cdba21c78d78d86777234a5/docs/readme-zh-dark.png">
    <img src="https://cdn.jsdelivr.net/gh/nxxxsooo/opencode-stickers@53e337ee05b7d7396cdba21c78d78d86777234a5/docs/readme-zh-light.png" alt="opencode-stickers：跟 AI 废什么话，发表情就得了。下面是一排七个表情，都是戴蓝毛线帽和黑框眼镜的圆脑袋小人" width="100%">
  </picture>
</p>

# OpenCode Stickers

[English](README.md) · 简体中文

**跟 AI 废什么话，发表情就得了。**<br>
别琢磨提示词了。点一下，它就去干，干完还回你一个。

76 个动态表情，用在 OpenCode 桌面版里，主角是 [mjshao.fun](https://mjshao.fun/identity) 的不倒翁小人。

[安装](#install) · [提示词收藏夹](#prompts) · [它们能干什么](#what) · [平时怎么用](#use) · [隐私](#privacy) · [自己改](#change)

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://cdn.jsdelivr.net/gh/nxxxsooo/opencode-stickers@10cab1ce1979fe9ce0eb143b7846f9780eacd698/tune-zh-dark.webp">
    <img src="https://cdn.jsdelivr.net/gh/nxxxsooo/opencode-stickers@10cab1ce1979fe9ce0eb143b7846f9780eacd698/tune-zh-light.webp" alt="四轮对话：打字配「怎么办」问主意，发「可以」让它改，发「多做几个」再要三版，最后配「这个好」定稿，AI 回了「完成」" width="800">
  </picture>
</p>

<a id="install"></a>

## 安装

需要 OpenCode 桌面版和 OpenCode 2.7。在 Mac 上做的、试过的；Windows 和 Linux 没试过。表情图大约占 24 MB。

1. 装插件：

   ```sh
   opencode plugin add github:nxxxsooo/opencode-stickers
   ```

2. 完全退出桌面版再打开，问到 Stickers 时点 **Enable**。
3. 打开一个会话，点输入框里的贴纸按钮，挑一个表情。输入框空着时，点一下就发出去了。

更新：`opencode plugin update github:nxxxsooo/opencode-stickers`。卸载：`opencode plugin remove github:nxxxsooo/opencode-stickers`。

它用的是 OpenCode 还在实验阶段的桌面插件接口（contract 1.22），OpenCode 更新后有可能失效。

<a id="prompts"></a>

## 新时代的提示词收藏夹

Codex 键盘才 [13 个键](https://openai.com/supply/co-lab/work-louder/)，哪够用？看看我平时给 AI 发的提示词，就是一个表情。每个表情背后都存着一段写好的话：

| 点一下 | 等于跟 AI 说 |
|:---:|---|
| <img src="https://cdn.jsdelivr.net/gh/nxxxsooo/opencode-stickers@918901d59d99574ec1c6a4c6200744005604658f/gui/images/ship.gif" width="72" alt="发"> | 把刚做好的东西发布出去。代码改动就走完全套：提交、开 PR、等检查、合并、发版、更新本机安装、核对，中间不逐步问。 |
| <img src="https://cdn.jsdelivr.net/gh/nxxxsooo/opencode-stickers@918901d59d99574ec1c6a4c6200744005604658f/gui/images/advise.gif" width="72" alt="怎么办"> | 给我出主意：第一句先说推荐做法，再讲理由，然后列一两个备选和各自的代价。等我点头再动手。 |
| <img src="https://cdn.jsdelivr.net/gh/nxxxsooo/opencode-stickers@918901d59d99574ec1c6a4c6200744005604658f/gui/images/variants.gif" width="72" alt="多做几个"> | 方向可以，再出几版不一样的，并排给我挑。 |
| <img src="https://cdn.jsdelivr.net/gh/nxxxsooo/opencode-stickers@918901d59d99574ec1c6a4c6200744005604658f/gui/images/eli5.gif" width="72" alt="说人话"> | 用大白话把刚才的回复重讲一遍。 |
| <img src="https://cdn.jsdelivr.net/gh/nxxxsooo/opencode-stickers@918901d59d99574ec1c6a4c6200744005604658f/gui/images/sleep.gif" width="72" alt="去睡了"> | 能做的都做完，早上给我一份结果。 |

<a id="what"></a>

## 它们能干什么

| 分组 | 举例 | AI 会怎么做 |
|---|---|---|
| 工具 | 继续、重试、换一个、上线 | 照着做，对象是你们刚说的那件事 |
| 沟通 | 收到、让我想想 | 当成一句回复，简短地接话 |
| | 为什么、讲原理、过一遍、教我、怎么办 | 好好讲清楚或给建议，不改任何东西 |
| | 开会去、去睡了、我回来了 | 你不在时接着做；发布、花钱、删东西、替你发消息，还是等你点头 |
| 情绪 | 666、狗头、大哭 | 陪你聊一句 |

每个表情的意思都写在 [`gui/stickers.ts`](gui/stickers.ts)。有几个提到了作者自己的命令，比如 `/save`、`/delegate`；你没有这些命令时，AI 按字面意思办。

从问进度到发布，点几下就走完。要补一句，就先打字再点表情，图文一起发。

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://cdn.jsdelivr.net/gh/nxxxsooo/opencode-stickers@10cab1ce1979fe9ce0eb143b7846f9780eacd698/ship-zh-dark.webp">
    <img src="https://cdn.jsdelivr.net/gh/nxxxsooo/opencode-stickers@10cab1ce1979fe9ce0eb143b7846f9780eacd698/ship-zh-light.webp" alt="四轮对话：依次发「进度」「继续」「发」「回读」，AI 汇报、写说明、发布、核对，最后回了「真棒」" width="800">
  </picture>
</p>

要走开就说一声，它接着做，要你点头的先留着。

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://cdn.jsdelivr.net/gh/nxxxsooo/opencode-stickers@10cab1ce1979fe9ce0eb143b7846f9780eacd698/away-zh-dark.webp">
    <img src="https://cdn.jsdelivr.net/gh/nxxxsooo/opencode-stickers@10cab1ce1979fe9ce0eb143b7846f9780eacd698/away-zh-light.webp" alt="三轮对话：发「去睡了」，AI 回「收到」接着做；发「我回来了」听汇报；发「上线」，AI 做完回了「下班」" width="800">
  </picture>
</p>

<a id="use"></a>

## 平时怎么用

- 鼠标停在表情上，能看到它会跟 AI 说什么。
- 右键给表情加星，加了星的排在最前面。要一次加好几个，点「整理星标」。
- 想让表情和文字一起发，就先打字：输入框里有东西时，点表情会放进输入框，等你按发送一起走。它在输入框里显示成几行文字。新会话还没开始时也是这样。
- 面板的颜色跟着你的 OpenCode 主题走。图里用的是青柠版 [Daruma](https://github.com/nxxxsooo/opencode-themes#opencode-daruma)，和这个小人是一套。
- 在终端里，表情显示成文字。

<a id="privacy"></a>

## 隐私

对话里只存那个词，图片不会发给模型。插件会在每个主会话的说明里加一小段表情含义。星标只存在你的电脑上。它要 `server-write` 权限，是为了点一下就能把表情发出去。

<a id="change"></a>

## 自己改

把仓库克隆下来，运行 `bun install`，再把文件夹的绝对路径写进 `~/.config/opencode/opencode.jsonc` 的 `plugins`，替换掉装好的那个。

1. 把 GIF 放进 `gui/images/`，文件名就是表情的英文名。`node sync.mjs <文件夹>` 可以整个文件夹拷进来。
2. 在 `gui/stickers.ts` 里加一行。`meaning` 是面板里的短句；AI 需要更完整的说法时，用 `detail` 代替。`about` 标出哪些是提问、哪些说你在不在、哪些只是回应。面板就按这个顺序排，一排 8 个。
3. 运行 `bun test` 和 `bun run typecheck`，再运行 `opencode reload`，在桌面版里点 **Enable**。

## 许可证

[MIT](LICENSE)
