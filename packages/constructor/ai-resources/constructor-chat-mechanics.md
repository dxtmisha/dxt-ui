---
name: constructor-chat-mechanics
description: Chat mechanics — messages, grouping, auto-scroll, composer state and keys, attachments, streaming, choices. Use when building on Chat constructors or debugging their behaviour. For the catalog use `ui-chat.md`.
---

# Chat Mechanics (`@dxtmisha/constructor`)

The chat does not own data: it emits events and the parent updates it. Prop lists, events and slot data are in `ai-types.md`. `Ui*` is a placeholder component prefix.

## 1. Wiring

**The composer is off by default** (`showComposer`), and `Chat` passes it only its event handlers. Everything about the input — `value`, `streaming`, `disabled`, `attachments`, `quotes`, `placeholder`, limits, remove and retry handlers — goes into `chatComposerAttrs`.

```vue
<UiChat
  :messages="messages"
  show-composer
  :chat-composer-attrs="{ streaming, quotes, attachments, onRemoveQuote: removeQuote }"
  @submit="send"
  @stop="stop"
/>
```

`chatMessageAttrs` are applied to every message.

## 2. `ChatMessage`

```ts
const messages = ref([
  { id: '1', role: 'user', content: 'Hi', status: 'sent' },
  { id: '2', role: 'assistant', content: '', status: 'thinking' }
])
```

- Neighbours with the same `role` and `authorName` are grouped (`autoGroup`), `system` messages never; `grouped` on a message overrides.
- Action buttons appear by message flags (`copyable`, `quotable`, `regeneratable`, `feedbackable`, `editable`, `retryable`). Retry is also shown for `status: 'error'` unless `retryable` is `false`.
- Copy writes to the clipboard by itself; `feedback` does not change by itself — update the message.
- **Selecting text inside a message offers to quote it** (`quotableSelection`, on by default, except `system`), even without `quotable`.
- `typing` / `typingText` show the status bar. An empty chat shows `emptyTitle`, `emptyDescription`, `suggestions` or the `empty` slot; a suggestion only emits `suggestionSelect`.
- The `message` slot replaces one message, the `default` slot replaces the whole list.

## 3. Scrolling

- Auto-scroll (`autoScroll`) follows new content only while the user is at the bottom (within `scrollBottomThreshold`).
- The scroll-down button appears away from the bottom or with `unreadCount`.
- `scrollToMessage(id)` scrolls and highlights for `highlightDuration`; clicking a quote with `messageId` does the same.
- Exposed: `scrollToBottom`, `scrollToMessage`, `isAtBottom`, `focusComposer`.
- **Give `Chat` a limited height**, otherwise nothing scrolls.

## 4. `ChatComposer`

| Key | Result |
| :--- | :--- |
| `Enter` | submit (`submitOnEnter`); does nothing while `streaming` |
| `Shift+Enter` | new line |
| `Backspace` at the start | emits `removeQuote` for the last quote |

- Sending is blocked when `disabled`, `readonly`, `streaming`, an attachment is `uploading`, or there is neither text nor (with `allowEmptyWithAttachments`, default) an attachment.
- `streaming` turns the send button into stop (`stop`).
- `submit` data: `{ text, quotes, attachments, segments }`. `clearOnSubmit` clears **only the text**: attachments and quotes are cleared by the parent.
- `quoteInline` puts quotes inside the text (rich editor); the `quotes` slot turns it off.

### Attachments

- Picked, pasted and dropped files are checked by `maxFiles` and `maxFileSize`: `attach(files)` gives the accepted raw files, `attachReject(files, 'size' | 'count')` the rest.
- `accept` filters only the file picker.
- Upload them yourself and pass back `attachments` `{ id, name, size, status, progress, error }`.
- **A file dropped on `Chat` outside the composer** (`droppable`) is emitted as `attach` without any of these checks, also when the composer is disabled.

## 5. `ChatChoices`

- `mode`: `single` submits on select (`autoSubmit`); `multiple` has a confirm button; `confirm` has confirm and cancel, and with no `options` submits the value `'confirm'`.
- `allowCustom` adds a button that only emits `custom`.
- `resolved` hides the buttons and makes it read-only.
- Arrows, `Home`, `End` move between options.
- Inside a message pass `choices`; events come as `choiceSelect`, `choiceSubmit`, `choiceCancel`, `choiceCustom` with the message `id`.

## 6. `ChatQuote`

A quoted fragment. With `clickable` a click emits `click` (`ChatMessage` and `ChatComposer` set it for quotes with `messageId`); `removable` adds a remove button that emits `remove`. Neither fires when `disabled`.

## 7. `ChatList` and `ChatListItem`

- A row is a `button`, or an `a` with `href` / `to`; `selected` sets `aria-current`.
- `ChatList` emits `select(id, item)` on every click and `update:selected(id)` only when the id changes; a `disabled` row emits neither.
- `typing` replaces the preview with the typing text; `unread` above `0` adds a badge and a hidden status text.
- `avatar` as a string is an image address; without an image the initials come from `name`. The avatar is decorative.
- Slots of the list: `avatar`, `message`, `meta` (next to the time), `empty`. Shared row props go in `itemAttrs`.

## 8. `ChatReactions` and `ChatDivider`

- `ChatReactions` is a `group` of toggle chips (`aria-pressed`). Items with an empty `value` or `count: 0` are not rendered.
- `select(value, selected)` and `add(event)` only report: open your own emoji picker on `add`. The add button needs `addable`.
- `ChatDivider` has `role="separator"` named by its label. With a `default` slot and no label the role is dropped, so screen readers read the content.
