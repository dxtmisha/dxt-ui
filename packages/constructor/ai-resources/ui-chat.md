---
name: ui-chat
description: Chat and AI assistant screens (`Chat`, `ChatComposer`, `ChatChoices`, `ChatList`, `ChatReactions`, `ChatDivider`). Use when building messengers, dialog lists, support chats, AI dialogs, message inputs, reactions or answer options.
---

# Chat

Behaviour details — `@dxtmisha/constructor:constructor-chat-mechanics.md`.

## 1. Ready Components

| Constructor | Purpose |
| :--- | :--- |
| `Chat` | Whole screen: header slot, message list, auto-scroll, suggestions, file drop, composer (with `show-composer`) |
| `ChatComposer` | Message input: text, quotes, attachments, send and stop |
| `ChatChoices` | Answer options, multiple choice or confirmation |
| `ChatList` | List of conversations with preview, time, unread counter and selection |
| `ChatReactions` | Reaction chips under a message with an add button |
| `ChatDivider` | Separator in a message list: date or unread messages |

## 2. Subcomponents — Low Priority

**Use ready components first.** A subcomponent is a part of a ready component and has **low priority**: take it only when the props and slots of the ready component cannot do the job.

| Subcomponent | Part of | Purpose |
| :--- | :--- | :--- |
| `ChatMessage` | `Chat` | One message: author, status, attachments, quotes, actions, choices |
| `ChatQuote` | `ChatMessage`, `ChatComposer` | Quoted fragment |
| `ChatListItem` | `ChatList` | One conversation row |

## 3. Choosing

- Full conversation: `Chat` with `messages`.
- Input only (search prompt, comment with files): `ChatComposer`.
- A question to the user outside a chat: `ChatChoices`.
- Layout: `layout="bubbles"` for messengers, `layout="feed"` for AI answers.

## 4. Conversation List and Reactions

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { UiChatDivider, UiChatList, UiChatReactions } from '@scope/ui-lib'

const selected = ref<string | number>('anna')
const list = [{ id: 'anna', name: 'Anna', message: 'See you', time: '10:24', unread: 2 }]
const reactions = ref([{ value: '👍', count: 3, selected: false }])

const toggle = (value: string, isSelected: boolean): void => {
  reactions.value = reactions.value.map(item => item.value === value
    ? { value, selected: isSelected, count: item.count + (isSelected ? 1 : -1) }
    : item)
}
</script>

<template>
  <UiChatList v-model:selected="selected" :list="list" aria-label="Conversations" />
  <UiChatDivider type="unread" />
  <UiChatReactions :list="reactions" addable @select="toggle" />
</template>
```

## 5. Remember

| Component | Model | Remember |
| :--- | :--- | :--- |
| `ChatList` | `v-model:selected` | every row needs `id`; rows are buttons, or links with `href` / `to` |
| `ChatReactions` | none | `select` gives the next state — update `list` yourself; `count: 0` hides a reaction |
| `ChatDivider` | none | `type="unread"` has a default text, `type="date"` needs `label` |
