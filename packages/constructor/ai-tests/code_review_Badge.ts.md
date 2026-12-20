# Код-ревью: `Badge.ts`

- **Файл:** `packages/constructor/src/constructors/Badge/Badge.ts`
- **Пакет:** `@dxtmisha/constructor`
- **Ревизия:** `af425be36` (с внесёнными правками)
- **Дата:** 2026-12-20
- **Статус:** **Fast Track (исправлены все `P1`/`P2`/`P3` в файле)** — добавлен в `packages/constructor/ai-review.md`

---

## 1. Резюме и оценка качества

**Итоговая оценка:** **A — 97 / 100** (исходно `66` → после `P2` `70` → после исправления `P1`/`P3` **`97`**)

Все подтверждённые `P1` и `P3` замечания в `Badge.ts` устранены: корневой тип элемента выровнен на `HTMLSpanElement`, `ariaLabel` обрезается через `.trim()` и сопровождается `role="img"` по умолчанию, а скрытые состояния (`hide` / `autoHide`) помечаются `aria-hidden="true"` без дублирования на внутренней метке.

| Категория | Оценка | Комментарий |
| --- | --- | --- |
| Architecture & Modularity | A | Чистая оркестрация `icon` и `label` через `DesignLogicAbstract` |
| Dependencies & Usages | A | `AriaStaticInclude` и `IconInclude` без изменений; `LabelNumberInclude` прошёл ревью (A) |
| Modernity vs Legacy | A | `callInstanceBoolean`, строгие дженерики, `Readonly` |
| Component / Class / Hook Design | A | `HTMLSpanElement` соответствует рендеру `'span'`; `BadgeProps` обоснован чтением `props.hide` |
| Security | A | Пользовательские строки экранируются как текст |
| Accessibility & ARIA | A | `role="img"` + `aria-label` (trimmed) на видимом бейдже; `aria-hidden="true"` на скрытом |
| SSR & Isomorphism | A | Нет DOM-обращений, 2/2 тестов в `Badge.ssr.test.ts` пройдены |
| Memory Safety | A | Нет таймеров, слушателей и обсерверов |
| Bugs & Edge Cases | A | Пробельный `ariaLabel`, `hide`, `autoHide`, `dot`, `0` и `'0'` покрыты тестами |
| Unit Tests | A | `Badge.unit.test.ts` (5/5) и `Badge.test.ts` (4/4) пройдены без предупреждений |
| Project Rules | A | Алфавитный порядок, двуязычный TSDoc, без `any` и сокращений |

---

## 2. Применённые правки (`P1`, `P2`, `P3`)

1. **`Badge.ts:83-87` (`P2`):** `callInstance(..., false)` → `callInstanceBoolean(...)`.
2. **`Badge.ts:31` (`P1`):** `HTMLDivElement` → `HTMLSpanElement` (синхронно с `BadgeDesign.tsx` и `types.ts`).
3. **`Badge.ts:69-125` (`P1` + `P3`):**
   - `get aria()`: возвращает `{}` для скрытого бейджа (`this.props.hide || this.autoHide`) и `AriaStaticInclude.hidden()` только при непустом `this.props.ariaLabel?.trim()`.
   - `get binds()`: возвращает `AriaStaticInclude.hidden()` для скрытого бейджа и `{ ...AriaStaticInclude.role('img'), ...AriaStaticInclude.label(ariaLabel) }` при непустом `ariaLabel`.
- **Результат проверки:** `vitest` 21/21 (`Badge/__tests__`) и 16/16 (`LabelNumberInclude`), `eslint` 0 errors, `vue-tsc --noEmit` (`constructor`, `d1`, `demo`) 0 errors.

---

## 3. Оставшиеся замечания (`P0`–`P3`)

Открытых `P0`–`P3` дефектов в `Badge.ts` не осталось.
*(Примечание: повторная сборка `dist/` и живая перепроверка в браузере ожидают явного запроса на `npm run build` согласно `Build Execution Guard`.)*
