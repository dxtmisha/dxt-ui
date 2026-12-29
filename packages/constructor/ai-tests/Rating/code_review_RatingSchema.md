# Код-ревью: `RatingSchema.ts`

## 1. Резюме и оценка качества

- **Оценка**: **B (88/100) -> A (100/100)**
- **Файл**: [RatingSchema.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Rating/RatingSchema.ts)
- **Назначение**: Микроразметка schema.org `AggregateRating` / `Rating` для самостоятельного `Rating`.

| Категория | Оценка | Комментарий |
|---|---|---|
| Architecture & Modularity | A | Использует `SchemaStaticInclude` и `toNumberOrUndefined`. |
| Dependencies & Usages | A | Получает `getMax` и `getValue` ленивыми геттерами. |
| Modernity vs Legacy | A | Чистый TS-класс. |
| Component / Class / Hook Design | A | Выбирает `AggregateRating` при положительном `count`, иначе `Rating`. |
| Security | A | Атрибуты через VNode `meta`. |
| Accessibility & ARIA | N/A | Не изменяет ARIA-разметку звёзд. |
| SSR & Isomorphism | A | Браузерных API нет. |
| Memory Safety | A | Без состояния. |
| Bugs & Edge Cases | A | После фикса отсекаются `NaN` и `Infinity` в `max`. |
| Unit Tests | A | Покрыт регрессионными случаями в `Rating.test.ts` и `Rating.ssr.test.ts`. |
| Project Rules | A | `any` и сокращений нет, двуязычный TSDoc. |

## 2. Применённые немедленные исправления (`P2` и не поведенческие `P1`)

- **P1 (не поведенческий баг граничного случая)** (`RatingSchema.ts:34`): `Math.max(0, Math.floor(NaN))` даёт `NaN`, а `NaN <= 0` ложно — микроразметка выводила бы `content="NaN"`. Добавлена проверка `!Number.isFinite(max) || max <= 0`.

```diff
-    if (max <= 0) {
+    if (!Number.isFinite(max) || max <= 0) {
       return false
     }
```

Проверка: `Rating.test.ts` (включая `max: Number.NaN` и `max: Number.POSITIVE_INFINITY`) и `Rating.ssr.test.ts` — 7/7.

## 3. Детальные замечания и баги (`P0`–`P3`)

- Нерешённых замечаний нет.
