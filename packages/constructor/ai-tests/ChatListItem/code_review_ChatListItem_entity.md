# Код-ревью сущности: `ChatListItem`

## 1. Резюме и оценка качества

- **Оценка**: **A (после исправлений)**
- **Папка**: [ChatListItem](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/ChatListItem)
- **Файлы**: [ChatListItem.ts](./code_review_ChatListItem.md), [ChatListItemDesign.tsx](./code_review_ChatListItemDesign.md), [ChatListItemInclude.ts](./code_review_ChatListItemInclude.md)
- **Тесты**: `ChatListItem.test.ts` и `ChatListItem.ssr.test.ts` проходят; story-тесты d1 проходят.

## 2. Применённые исправления

| Серьёзность | Что исправлено | Где | Проверка |
| --- | --- | --- | --- |
| P2 | Декоративный аватар имел `role="button"` внутри кнопки строки (axe `nested-interactive`) | [ChatListItemDesign.tsx:89](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/ChatListItem/ChatListItemDesign.tsx#L89) | axe без `nested-interactive`; клик по аватару выбирает строку. |
| P3 | Скрытый текст статуса не имел позиционированного предка | [style.scss:5](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/ChatListItem/style.scss#L5) | TC-VIS в браузере. |
| P3 | Демо: аватар из слота получал фокус внутри `aria-hidden` | [DemoChatListItemPage.vue:83](file:///Users/tung/Documents/GitHub/dxt-ui/packages/demo/src/pages/components/DemoChatListItemPage.vue#L83) | axe. |

## 3. Детальные замечания (`P0`–`P3`)

Все 3 замечания исправлены, подробности в [test-report.md](./test-report.md).
