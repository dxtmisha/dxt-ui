# Код-ревью сущности: `Comment`

## 1. Резюме и оценка качества

- **Оценка**: **A (после исправлений)**
- **Папка**: [Comment](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Comment)
- **Файлы**: [Comment.ts](./code_review_Comment.md), [CommentDesign.tsx](./code_review_CommentDesign.md), [CommentInclude.ts](./code_review_CommentInclude.md)
- **Тесты**: `Comment.test.ts` и `Comment.ssr.test.ts` проходят; story-тесты d1 проходят.

## 2. Применённые исправления

| Серьёзность | Что исправлено | Где | Проверка |
| --- | --- | --- | --- |
| P3 | Под каждым комментарием без ответов оставался пустой блок `replies` с отступом | [style.scss:42](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Comment/style.scss#L42) | TC-VIS в браузере. |
| P3 | Контраст имени и текста отключённого комментария 3.14:1 в тёмной теме | [properties.json:33](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/Comment/properties.json#L33) | axe `color-contrast` без нарушений. |
| P3 | Демо: ссылка в слоте имела контраст 1.58:1 в тёмной теме | [DemoCommentPage.vue:89](file:///Users/tung/Documents/GitHub/dxt-ui/packages/demo/src/pages/components/DemoCommentPage.vue#L89) | axe. |

## 3. Детальные замечания (`P0`–`P3`)

Все 3 замечания исправлены, подробности в [test-report.md](./test-report.md).
