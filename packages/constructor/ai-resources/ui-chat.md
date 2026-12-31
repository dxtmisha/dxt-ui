---
name: ui-chat
description: Chat and AI assistant screens (`Chat`, `ChatMessage`, `ChatComposer`, `ChatChoices`, `ChatQuote`). Use when building messengers, support chats, AI dialogs, message inputs or answer options.
---

# Chat

Behaviour details — `@dxtmisha/constructor:constructor-chat-mechanics.md`.

## 1. Ready Components

| Constructor | Purpose |
| :--- | :--- |
| `Chat` | Whole screen: header slot, message list, auto-scroll, suggestions, file drop, composer (with `show-composer`) |
| `ChatComposer` | Message input: text, quotes, attachments, send and stop |
| `ChatChoices` | Answer options, multiple choice or confirmation |

## 2. Subcomponents — Low Priority

**Use ready components first.** A subcomponent is a part of a ready component and has **low priority**: take it only when the props and slots of the ready component cannot do the job.

| Subcomponent | Part of | Purpose |
| :--- | :--- | :--- |
| `ChatMessage` | `Chat` | One message: author, status, attachments, quotes, actions, choices |
| `ChatQuote` | `ChatMessage`, `ChatComposer` | Quoted fragment |

## 3. Choosing

- Full conversation: `Chat` with `messages`.
- Input only (search prompt, comment with files): `ChatComposer`.
- A question to the user outside a chat: `ChatChoices`.
- Layout: `layout="bubbles"` for messengers, `layout="feed"` for AI answers.
