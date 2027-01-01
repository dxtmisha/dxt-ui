---
name: constructor-chat-properties
description: Per-component properties.json setup for Chat, ChatComposer, ChatChoices, ChatList, ChatMessage, ChatQuote, ChatReactions, ChatDivider. Use when configuring messengers, support or AI chat screens in a UI library; for JSON syntax use `@dxtmisha/constructor:constructor-component-properties-json-and-design-tokens.md`.
---

# Chat: `properties.json`

Configure each component in the UI library file `src/components/Ui/<Name>/properties.json`, then run `npm run ui -- --name <Name>`.

Syntax: `@dxtmisha/constructor:constructor-component-properties-json-and-design-tokens.md`. Which component to take: `@dxtmisha/constructor:ui-chat.md`.

## 1. Rules

- Start with `"main": "{d.<name>}"` (camelCase name): it brings the constructor hooks. Never copy them by hand.
- Only set or extend the keys listed for the component. Tokens in examples are samples: use your library's tokens.
- A variable without default or fallback should get a value, otherwise its style has no effect.
- `~enter` is `_prop: false` and set by code during file drag: style the drop state there, do not expose it.
- Keep `~layout` (`bubbles`, `feed`) configured in both `Chat` and `ChatMessage`.

## 2. Components

### `Chat`
Set `maxContentWidth` (fallback 100%); style `#messages`, `#empty*`, `#suggestions`, `#scrollBottom`, `#dropOverlay`, `#footer`.
- Variables: `maxContentWidth` (fallback `100%`)
- Elements: `#header` `#body` `#messages` `#empty` `#emptyTitle` `#emptyDescription` `#suggestions` `#statusBar` `#scrollBottom` `#dropOverlay` `#dropLabel` `#footer`
- Modifiers: `~layout` (bubbles, feed) default `bubbles`; `~compact`; `~bordered` on by default; `~fullHeight`; `~enter` [no prop]

```json
{
  "main": "{d.chat}",
  "maxContentWidth": "100%"
}
```

### `ChatComposer`
Set `maxHeight` of the editor; style `#editor`, `#toolbar`, buttons, `~streaming`, `~quoteInline`.
- Variables: `maxHeight`
- Elements: `#header` `#attachments` `#attachment` `#quotes` `#editor` `#input` `#toolbar` `#toolbarStart` `#toolbarEnd` `#attachButton` `#submitButton` `#footer` `#fileInput`
- Modifiers: `~quoteInline`; `~streaming`; `~enter` [no prop]
- States: `disabled` `readonly`

```json
{
  "main": "{d.chatComposer}",
  "maxHeight": "calc({sys.spacing.xl} * 8)"
}
```

### `ChatChoices`
Style `#option` and its parts; `~mode` differs for single, multiple and confirm; `~resolved` is the answered state.
- Elements: `#question` `#description` `#list` `#option` `#optionIcon` `#optionContent` `#optionLabel` `#optionDescription` `#actions` `#custom`
- Modifiers: `~mode` (single, multiple, confirm) default `single`; `~resolved`; `~compact`
- States: `disabled`

```json
{
  "main": "{d.chatChoices}",
  "#list": {"gap": "{sys.spacing.xs}"}
}
```

### `ChatList`
Style `#list`, `#item`, `#empty`.
- Elements: `#list` `#item` `#empty`

```json
{
  "main": "{d.chatList}",
  "#list": {"gap": "{sys.spacing.x}"}
}
```

### `ChatReactions`
Style `#item` (reaction chip) and `#add`.
- Elements: `#item` `#add`
- States: `disabled`

### `ChatDivider`
Set `borderWidth` of the line; style `#label`; `~type` unread usually gets its own colour.
- Variables: `borderWidth`
- Elements: `#label`
- Modifiers: `~type` (date, unread) default `date`

```json
{
  "main": "{d.chatDivider}",
  "borderWidth": "{sys.spacing.outline}"
}
```

## 3. Subcomponents

### `ChatMessage`
Set `maxBubbleWidth` (fallback 100%); style `#bubble`, `#meta`, `#typingDot`; define `~role`, `~status`, `~grouped`. `~align` is set by code.
- Variables: `maxBubbleWidth` (fallback `100%`)
- Elements: `#avatar` `#container` `#meta` `#author` `#badge` `#time` `#before` `#bubble` `#quotes` `#attachments` `#attachment` `#content` `#typing` `#typingDot` `#after` `#choices` `#footer` `#actions` `#deliveryStatus` `#selectionAction` `#liveStatus`
- Modifiers: `~role` (user, assistant, operator, system) default `assistant`; `~align` (incoming, outgoing, center) [class set by code]; `~layout` (bubbles, feed) default `bubbles`; `~status` (sending, sent, delivered, read, thinking, streaming, error); `~grouped`; `~highlighted`; `~selected`

```json
{
  "main": "{d.chatMessage}",
  "maxBubbleWidth": "82%"
}
```

### `ChatQuote`
Style `#author`, `#text`, `#remove`; `~clickable`, `~inline`.
- Elements: `#icon` `#body` `#author` `#text` `#remove`
- Modifiers: `~inline`; `~clickable`
- States: `disabled`

```json
{
  "main": "{d.chatQuote}",
  "#body": {"gap": "{ref.spacing.2px}", "focus-visible": {"outline": "{outline.md}"}}
}
```

### `ChatListItem`
Style `#avatar`, `#name`, `#time`, `#message`, `#badge`, `#status`, `selected`, `disabled`.
- Elements: `#avatar` `#content` `#header` `#name` `#time` `#body` `#message` `#badge` `#status`
- States: `selected` `disabled`

```json
{
  "main": "{d.chatListItem}",
  "#content": {"gap": "{ref.spacing.2px}"}
}
```
