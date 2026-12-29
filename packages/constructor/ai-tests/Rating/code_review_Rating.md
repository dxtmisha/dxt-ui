# Код-ревью: `Rating.ts`

## 1. Резюме и оценка качества

- **Оценка**: **B (86/100) -> A (100/100)**
- **Файл**: [Rating.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Rating/Rating.ts)
- **Назначение**: Оркестратор рейтинга и опциональной микроразметки `AggregateRating` / `Rating`.

| Категория | Оценка | Комментарий |
|---|---|---|
| Architecture & Modularity | A | `schema` добавлен в `RatingConstructors` и `constructorItems` в алфавитном порядке. |
| Dependencies & Usages | A | Ленивое создание через `canCreate`. |
| Modernity vs Legacy | A | Соответствует `DesignLogicAbstract`. |
| Component / Class / Hook Design | A | Геттер `binds` пробрасывает `callInstance('schema', ...)`. |
| Security | A | `v-html` и `eval` нет. |
| Accessibility & ARIA | A | Ряд звёзд с `role="img"` и локализованной подписью сохранён. |
| SSR & Isomorphism | A | Браузерных API нет. |
| Memory Safety | A | Утечек нет. |
| Bugs & Edge Cases | A | После фикса `getMax()` безопасен для `NaN` и `Infinity`. |
| Unit Tests | A | `Rating.test.ts` (5/5), `Rating.ssr.test.ts` (2/2). |
| Project Rules | A | `any` и сокращений нет. |

## 2. Применённые немедленные исправления (`P2` и не поведенческие `P1`)

- **P1 (не поведенческий баг)** (`Rating.ts:147-151`): при `max: Number.POSITIVE_INFINITY` вызов `Array.from({ length: this.getMax() })` в `getStars()` бросал `RangeError: Invalid array length`. Добавлена проверка `Number.isFinite(raw)`.

```diff
   getMax(): number {
-    return Math.max(0, Math.floor(this.props.max ?? 5))
+    const raw = this.props.max ?? 5
+
+    return Number.isFinite(raw) ? Math.max(0, Math.floor(raw)) : 0
   }
```

Проверка: `Rating.test.ts` (5/5), `Rating.ssr.test.ts` (2/2), `eslint` без замечаний.

## 3. Детальные замечания и баги (`P0`–`P3`)

- Нерешённых замечаний нет.
