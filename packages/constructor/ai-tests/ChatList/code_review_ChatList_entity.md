# Код-ревью сущности: `ChatList`

## 1. Резюме и оценка качества

- **Оценка**: **A (после исправлений)**
- **Папка**: [ChatList](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/ChatList)
- **Файлы**: [ChatList.ts](./code_review_ChatList.md), [ChatListDesign.tsx](./code_review_ChatListDesign.md)
- **Тесты**: `ChatList.test.ts` и `ChatList.ssr.test.ts` проходят; story-тесты d1 проходят.

## 2. Применённые исправления

| Серьёзность | Что исправлено | Где | Проверка |
| --- | --- | --- | --- |
| P1 | Строки с роутерным `to` не отправляли `select` и `update:selected` | [ChatList.ts:75](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/ChatList/ChatList.ts#L75) | `ChatList.test.ts`: «emits select for a row that opens a router address» (до правки падал). |
| P2 | Декоративный аватар имел `role="button"` внутри кнопки строки (axe `nested-interactive`) | [ChatListItemDesign.tsx:89](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/ChatListItem/ChatListItemDesign.tsx#L89) | axe без `nested-interactive`; клик по аватару выбирает строку. |

## 3. Детальные замечания (`P0`–`P3`)

Все 2 замечания исправлены, подробности в [test-report.md](./test-report.md).
