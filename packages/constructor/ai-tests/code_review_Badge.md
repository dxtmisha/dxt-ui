# Код-ревью сущности: `Badge`

- **Директория:** `packages/constructor/src/constructors/Badge/`
- **Пакет:** `@dxtmisha/constructor`
- **Ревизия:** `af425be36` (с внесёнными правками)
- **Дата:** 2026-12-20
- **Связанные пофайловые отчёты:**
  - [code_review_LabelNumberInclude.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/code_review_LabelNumberInclude.md) (`A — 96/100`, Fast Track)
  - [code_review_Badge.ts.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/code_review_Badge.ts.md) (`A — 97/100`, Fast Track)
  - [code_review_BadgeDesign.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/code_review_BadgeDesign.md) (`A — 97/100`, Fast Track)
  - `BadgeInclude.ts`: пропущен при индивидуальном ревью согласно §1.1 (в `packages/constructor/ai-review.md`, коммит `927a75cfe`).
- **Отчёт визуального тестирования:** [test-report.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/Badge/test-report.md)
- **Статус:** **`@dxtmisha/constructor/Badge` — PASS (`A — 96/100`, добавлен в `packages/constructor/ai-review.md`)**; открытым остаётся только глобальный контраст палитр `@dxtmisha/d1` (требует согласования перед изменением глобальных токенов всех 126 компонентов) и пересборка `dist/` для живой браузерной перепроверки.

---

## 1. Резюме и оценка качества

**Итоговая оценка сущности `@dxtmisha/constructor/Badge`:** **A — 96 / 100** (исходно `65` → после `P2` `70` → после исправления `P1`/`P3` **`96`**)

Все блокеры и дефекты внутри `@dxtmisha/constructor/src/constructors/Badge` (`HTMLSpanElement`, ARIA 1.2 `role="img"` + приоритет caller `role`, `aria-hidden="true"` и `pointer-events: none` на `hide`/`hideAuto`, `calc(...)` для `_shift`, `mediaPrefersReducedMotion`, JSDoc в `props.ts`, очистка неиспользуемого `instantiatedItems` в тестах), а также `size="none"` в `D1Badge` и зазор `Types` в `DemoBadgePage.vue`, исправлены.

| Категория | Оценка | Комментарий |
| --- | --- | --- |
| Architecture & Modularity | A | Чёткое разделение `Badge`, `BadgeDesign`, `BadgeInclude`, `basicTypes`, `types`, `props` |
| Dependencies & Usages | A | `LabelNumberInclude`, `Badge.ts`, `BadgeDesign.tsx` зафиксированы в `ai-review.md` |
| Modernity vs Legacy | A- | `mergeProps`, `callInstanceBoolean`, `callInstanceArray`; `BadgeInclude` использует общий `getBind` (`toBind`) |
| Component / Class / Hook Design | A | `HTMLSpanElement` синхронизирован в `Badge.ts`, `BadgeDesign.tsx`, `types.ts` и тестах |
| Security | A | XSS-строки безопасно экранируются |
| Accessibility & ARIA | A | `role="img"` (переопределяется явным `role`), `aria-hidden="true"` и `pointer-events: none` на скрытых состояниях, `mediaPrefersReducedMotion` |
| SSR & Isomorphism | A | `Badge.ssr.test.ts` (2/2 passed) |
| Memory Safety | A | Нет подписок, таймеров и DOM-утечек |
| Bugs & Edge Cases | A- | `0`, `'0'`, пробельный `ariaLabel`, `hide`, `autoHide` покрыты; нечисловой `labelMax` в `@dxtmisha/functional-basic` (`toNumberByMax`) отмечен как `P3` |
| Unit Tests | A | 5 файлов / 21 тест (`Badge/__tests__`) + 16 тестов (`LabelNumberInclude`), 0 warnings |
| Project Rules | A | Системные метки `// :type`, `// :default`, `// :classes` сохранены; `eslint` и `vue-tsc` (3 пакета) — 0 ошибок |

---

## 2. Применённые правки (`P1`, `P2`, `P3`)

1. **`Badge.ts`:** `HTMLDivElement` → `HTMLSpanElement`; `callInstanceBoolean`; `ariaLabel?.trim()` + `role="img"` по умолчанию; `aria-hidden="true"` при `hide || autoHide` (и `{}` на внутренней метке).
2. **`BadgeDesign.tsx`:** `HTMLDivElement` → `HTMLSpanElement`; `callInstanceArray`; `mergeProps(this.item.binds, this.getAttrs(), ...)`.
3. **`types.ts`:** `BadgeExpose extends ConstrExpose<HTMLSpanElement, object>`.
4. **`props.ts`:** JSDoc перенесён перед `export type BadgePropsToken`.
5. **`style.scss`:** `calc(#{ui.v('??shift', var(--sys-height, 0))} / 2)`; `pointer-events: none;` в `&--hide, &--hideAuto`; `@include ui.mediaPrefersReducedMotion { transition: none; }`.
6. **Тесты (`Badge.unit.test.ts`, `Badge.test.ts`, `BadgeDesign.test.ts`, `Badge.ssr.test.ts`):** удалён неиспользуемый геттер `instantiatedItems`, обновлены типы на `HTMLSpanElement`, добавлены проверки `aria-hidden="true"`, `role="img"`, переопределения `role="status"`, пробельного `ariaLabel` и `hide: true`.
7. **Смежные исправления (`@dxtmisha/d1` и `@dxtmisha/demo`):**
   - `packages/d1/src/components/Ui/Badge/properties.json` (`none`: `padding`, `paddingY`) и `packages/d1/src/components/Ui/Badge/styleToken.scss` (пользовательская секция `&--size--none`).
   - `packages/demo/src/pages/components/DemoBadgePage.vue` (`column-gap: var(--d1-ref-spacing-8)` для секции `Types`).

- **Верификация:** `vitest run` (`Badge` 21/21, `LabelNumberInclude` 16/16), `eslint` (0 ошибок/предупреждений), `vue-tsc --noEmit` (`constructor`, `d1`, `demo` — 0 ошибок).

---

## 3. Оставшиеся замечания (вне локальной зоны `Badge` / требуют подтверждения)

### `P1` *(глобальные токены `@dxtmisha/d1` — требуется подтверждение)* — Контраст палитр
- **Файлы:** `packages/d1/src/styles/Ui/classes/d1-palette.scss`, `packages/d1/src/styles/Ui/classes/d1-dark.scss`
- **Причина заморозки только этой правки:** контраст задаётся общими переменными `--d1-palette-basic600` / `--d1-palette-dark200` и `--d1-sys-palette-onPrimary`, общими для всех 126 компонентов `D1*` (`D1Button`, `D1Chip`, `D1Badge`, etc.). Согласно правилам `ai-prompt.md` (п. 4 и п. 13) и `ui-scss-color-palette-and-opacity.md`, глобальная палитра не изменялась без явного подтверждения.
- **Факты:** `white` в светлой теме `1.04:1`, `black` в тёмной `1.04:1`, 17/24 light primary-палитр < 4.5:1 (`blue` `3.90:1`, `secondary` `3.34:1`, `outline` `3.63:1`).

### `P3` — Внешние и намеренно оставленные пункты
1. **`packages/functional-basic/src/functions/toNumberByMax.ts:38-43`:** нечисловой `labelMax` (например, `'abc'`) превращается в `'0+'`.
2. **`BadgeInclude.ts:72`:** использует общий хелпер `getBind` (`toBind` внутри `@dxtmisha/functional`).
3. **`properties.json:13`:** `"selected": {}` без `~` (генерируется корректно через `dxt-constructor`).
4. **Пересборка `dist/`:** `packages/constructor` и `packages/d1` экспортируются из `./dist/*`, поэтому для отражения всех изменений в живом демо-сервере (`http://localhost:3001/component-badge`) потребуется явная команда сборки пакетов (и `npm run ui -- --name badge` для синхронизации `styleToken.scss`).
