# opencode-stickers

Prototype. Animated stickers in OpenCode Desktop conversations, both ways.

- The assistant writes a `sticker` code block holding one word, and the desktop app draws the GIF in its place.
- The smiley in the composer opens a picker. A click sends the same block as your message. On a new-session draft it goes into the composer instead.
- Tool stickers (继续, 保存, 重试, …) tell the assistant to do something, talk stickers answer it, the rest are moods. What each one means to it is in `src/instruction.ts`.

The conversation only ever holds the word, so no image reaches the model. The terminal shows the word as text.

GIFs are not in git. Copy them in first:

```sh
node sync.mjs <folder with ok.gif, approve.gif, …>
```

The desktop part asks for `server-write`, which it needs to send a sticker with one click.

Design files (demo, screenshots) are in `Designs/personal/opencode-stickers/`; the stickers themselves are made in `Designs/personal/mjshao-identity/stickers/`.
