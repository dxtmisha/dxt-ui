# Код-ревью сущности: `CommentList`

## 1. Резюме и оценка качества

- **Оценка**: **A (после исправлений)**
- **Папка**: [CommentList](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/CommentList)
- **Файлы**: [CommentList.ts](./code_review_CommentList.md), [CommentListDesign.tsx](./code_review_CommentListDesign.md)
- **Тесты**: `CommentList.test.ts` и `CommentList.ssr.test.ts` проходят; story-тесты d1 проходят.

## 2. Применённые исправления

| Серьёзность | Что исправлено | Где | Проверка |
| --- | --- | --- | --- |
| P2 | После «Delete» фокус клавиатуры падал на `body` | [CommentList.ts:99](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/CommentList/CommentList.ts#L99) | `CommentList.test.ts`, TC-A11Y в браузере. |
| P3 | Под каждым комментарием без ответов оставался пустой блок `replies` с отступом | [style.scss:42](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Comment/style.scss#L42) | TC-VIS в браузере. |
| P3 | При `maxDepth` больше 2 в колонке 320px кнопка «Delete» обрезалась до «Dele…» | [styleToken.scss:41](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/CommentList/styleToken.scss#L41) | Скриншот узкой колонки. |

## 3. Детальные замечания (`P0`–`P3`)

Все 3 замечания исправлены, подробности в [test-report.md](./test-report.md).
