# Код-ревью: `ImageCoordinator.ts`

- **Файл**: [ImageCoordinator.ts](../../src/constructors/Image/ImageCoordinator.ts)
- **Сущность**: `Image` (обрезка по четырём отступам)
- **Зависимости**: `isArray`, `isNumber` (`@dxtmisha/functional`)

## 1. Итог и оценка качества

- **Оценка**: **`A (99/100)` → `A (100/100)`** (после исправлений)
- **Вердикт**: Исправления внесены и покрыты тестами, открытых находок нет.

| Категория | Оценка | Комментарий |
| --- | :---: | --- |
| Architecture & Modularity | A | Чистые вычисления по пропу `coordinator`. |
| Dependencies & Usages | A | Импорты перечислены в шапке, циклов времени выполнения не найдено. |
| Modernity vs Legacy | A | ES2022+, без устаревших приёмов и обходных путей. |
| Component / Class / Hook Design | A | Правила сокращённой записи повторяют CSS. |
| Security | A | Значения ограничены числами 0–100. |
| Accessibility & ARIA | N/A | Разметку и ARIA не формирует. |
| SSR & Isomorphism | A | Не зависит от браузера. |
| Memory Safety | A | Состояния не хранит. |
| Bugs & Edge Cases | A | Отрицательный размер исключён, деление на ноль заменяется на 100%. |
| Unit Tests | A | `ImageCoordinator.test.ts`: 24/24. |
| Project Rules | A | Нет `any` и сокращений; комментарии и JSDoc построчно не проверялись. |

## 2. Применённые исправления

1. **`ImageCoordinator.ts:92` (`P3`, Bugs & Edge Cases)** — Размер ограничен нулём. При сумме противоположных отступов больше 100 получался отрицательный `background-size`, и браузер его отбрасывал.

   ```diff
   @@ -91,4 +91,4 @@ export class ImageCoordinator {
        return {
   -      width: 100 - coordinator[1] - coordinator[3],
   -      height: 100 - coordinator[2] - coordinator[0]
   +      width: Math.max(0, 100 - coordinator[1] - coordinator[3]),
   +      height: Math.max(0, 100 - coordinator[2] - coordinator[0])
        }
   ```

   - **Тест**: `ImageCoordinator.test.ts`, пройдены.

## 3. Подробные находки (`P0`–`P3`)

Открытых находок нет.
