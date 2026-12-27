# Код-ревью: `CarouselMultipleLayout.ts`

## 1. Резюме и оценка качества

- **Файл:** [`packages/constructor/src/constructors/CarouselMultiple/CarouselMultipleLayout.ts`](../../../src/constructors/CarouselMultiple/CarouselMultipleLayout.ts)
- **Оценка:** **88/100 → 100/100 (Grade A)**
- **Статус:** Fast Track (0 нерешённых `P0`/`P1`)

| Категория | Оценка | Комментарий |
| --- | --- | --- |
| Architecture & Modularity | A | Чистая изоляция расчётов колонок, `peek`, шагов навигации и остановок пагинации |
| Dependencies & Usages | A | Переиспользуются `isString`, `isDomRuntime`, `toNumber` и `DesignLifecycleAbstract` (`typeof === 'number'` оставлен для строгого сужения без строк) |
| Modernity vs Legacy | A | Vue 3 `ref`/`watch`, корректная поддержка `rem` и `px` |
| Component / Class / Hook Design | A | Строгий порядок членов и методов (`get` → `is*` → `get*` → `update` → `onMounted` → `protected`) |
| Security | A | Нет инъекций, строгая валидация CSS-длин |
| Accessibility & ARIA | N/A | Расчётный класс (ARIA на уровне оркестратора) |
| SSR & Isomorphism | A | Проверки `isDomRuntime()` и `typeof getComputedStyle === 'function'` |
| Memory Safety | A | `watch` регистрируется через `DesignLifecycleAbstract.registerWatch` и очищается при unmount |
| Bugs & Edge Cases | A | Исправлены отрицательные строки, `'0px'`/`'0'` для `peek`, `rem` для `itemWidth` и реактивный клампинг |
| Unit Tests | A | Покрыто отдельным `CarouselMultipleLayout.test.ts` |
| Project Rules | A | Без сокращений, двуязычный JSDoc без обратных кавычек |

## 2. Применённые немедленные исправления (`P2` и неповеденческие `P1`)

1. **`CarouselMultipleLayout.ts:3-48` (`P2`, Project Rules / Boundary Hygiene):**
   - Заменена ручная проверка `typeof value === 'string'` на `isString` из `@dxtmisha/functional` (`typeof value === 'number'` сохранён, так как `isNumber` в пакете принимает также числовые строки и не сужает тип до `number`).
   - `formatCssLength` теперь отклоняет отрицательные числовые строки (`'-10'`, `'-10px'`), согласованно с отрицательными числами.
2. **`CarouselMultipleLayout.ts:349-374` (`P2`, Bugs & Edge Cases):**
   - `isPeekEnabled()` теперь возвращает `false` для нулевых и отрицательных строковых длин (`'0'`, `'0px'`, `'0.0rem'`, `'-8px'`), исключая ложный модификатор `--peek`.
3. **`CarouselMultipleLayout.ts:382-415` (`P2`, Ergonomics):**
   - `parseItemWidthPixels()` теперь поддерживает строки в `rem` с учётом `getComputedStyle(document.documentElement).fontSize` в DOM и fallback `16px` в SSR.
4. **`CarouselMultipleLayout.ts:48-77, 326-345` (`P1`, Bugs & Edge Cases — без изменения публичного контракта):**
   - Класс расширен от `DesignLifecycleAbstract` с реактивным `watch` на `columns`, `itemWidth`, `itemAuto`, `gap`, `peek`, `snapAlign` и опциональным колбэком `onLayoutChange`. Это гарантирует, что при динамическом увеличении `columns` или смене режима `selected` корректно ограничивается до нового `maxIndex`, а метрики дорожки пересчитываются.
5. **`CarouselMultipleLayout.ts:1-415` (`P2`, JSDoc / Codegen):**
   - Удалены обратные кавычки внутри JSDoc-комментариев во избежание `TS1005` при генерации `wikiData.ts`.

## 3. Подробные замечания (`P0`–`P3`)

Нерешённых замечаний `P0`–`P2` нет. Замечания `P3` отсутствуют.
