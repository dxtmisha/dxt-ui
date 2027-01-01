# Код-ревью сущности: `NotificationList`

## 1. Резюме и оценка качества

- **Оценка**: **A (после исправлений)**
- **Папка**: [NotificationList](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/NotificationList)
- **Файлы**: [NotificationList.ts](./code_review_NotificationList.md), [NotificationListDesign.tsx](./code_review_NotificationListDesign.md)
- **Тесты**: `NotificationList.test.ts` и `NotificationList.ssr.test.ts` проходят; story-тесты d1 проходят.

## 2. Применённые исправления

| Серьёзность | Что исправлено | Где | Проверка |
| --- | --- | --- | --- |
| P1 | Строки с роутерным `to` не отправляли `select` | [NotificationList.ts:144](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/NotificationList/NotificationList.ts#L144) | `NotificationList.test.ts`: «emits select for a row that opens a router address». |
| P2 | Скрытое через `autoHide` уведомление не показывалось после возврата в `list` (например, «Отменить») | [NotificationList.ts:193](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/NotificationList/NotificationList.ts#L193) | `NotificationList.test.ts`: «shows a dismissed row again…». |
| P2 | После крестика или «прочитать всё» фокус клавиатуры падал на `body` | [ListFocusInclude.ts:9](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/classes/ListFocusInclude.ts#L9), [NotificationList.ts:170](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/NotificationList/NotificationList.ts#L170) | `NotificationList.test.ts`, `ListFocusInclude.test.ts`, TC-A11Y в браузере. |

## 3. Детальные замечания (`P0`–`P3`)

Все 3 замечания исправлены, подробности в [test-report.md](./test-report.md).
