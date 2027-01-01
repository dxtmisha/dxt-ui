# Код-ревью сущности: `NotificationItem`

## 1. Резюме и оценка качества

- **Оценка**: **A (после исправлений)**
- **Папка**: [NotificationItem](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/NotificationItem)
- **Файлы**: [NotificationItem.ts](./code_review_NotificationItem.md), [NotificationItemDesign.tsx](./code_review_NotificationItemDesign.md), [NotificationItemInclude.ts](./code_review_NotificationItemInclude.md)
- **Тесты**: `NotificationItem.test.ts` и `NotificationItem.ssr.test.ts` проходят; story-тесты d1 проходят.

## 2. Применённые исправления

| Серьёзность | Что исправлено | Где | Проверка |
| --- | --- | --- | --- |
| P1 | На узком экране кнопки `actions` сжимали текст в колонку по 5–6 символов | [NotificationItemDesign.tsx:244](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/NotificationItem/NotificationItemDesign.tsx#L244), [style.scss:52](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/NotificationItem/style.scss#L52) | Скриншоты 320 и 1280, iOS Safari. |
| P2 | Декоративный аватар имел `role="button"` внутри кнопки уведомления (axe `nested-interactive`) | [NotificationItemDesign.tsx:95](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/NotificationItem/NotificationItemDesign.tsx#L95) | axe без `nested-interactive`; тест «keeps the decorative avatar…». |
| P3 | Скрытое уведомление оставалось скрытым, если компонент переиспользован с новым `id` | [NotificationItem.ts:97](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/NotificationItem/NotificationItem.ts#L97) | `NotificationItem.test.ts`: «shows itself again…». |
| P3 | Нажимался только текст, а не вся строка; высота цели 20px | [style.scss:36](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/NotificationItem/style.scss#L36) | Клик по отступу даёт событие, клик по крестику — нет. |
| P3 | Непрочитанное отличалось визуально только цветом | [properties.json:49](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/NotificationItem/properties.json#L49) | Сравнение `font-weight` в браузере. |
| P3 | Рамка фокуса лежала вплотную на иконке и тексте | [properties.json:17](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/NotificationItem/properties.json#L17) | Скриншот фокуса. |

## 3. Детальные замечания (`P0`–`P3`)

Все 6 замечания исправлены, подробности в [test-report.md](./test-report.md).
