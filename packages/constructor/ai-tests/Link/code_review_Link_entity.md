# Code Review Entity: `Link` (`constructor` + `D1Link`)

## 1. Краткое резюме и оценка качества

**Итоговая оценка сущности:** `72 / 100 -> 99 / 100` — **Grade `A`**  
**Статус финализации:** **Пройдено (`Fast Track`)**. Записи `Link.ts`, `LinkDesign.tsx`, `LinkInclude.ts` и `Link` добавлены в [`ai-review.md`](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-review.md).

Пофайловые отчёты:
- [`code_review_Link.ts.md`](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/Link/code_review_Link.ts.md) — `74 -> 99 / 100` (`A`)
- [`code_review_LinkDesign.tsx.md`](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/Link/code_review_LinkDesign.tsx.md) — `100 / 100` (`A`)
- [`code_review_LinkInclude.ts.md`](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/Link/code_review_LinkInclude.ts.md) — `98 -> 100 / 100` (`A`)

| Категория | Оценка | Примечание |
| --- | :---: | --- |
| Architecture & Modularity | `A` | Чёткое разделение: `Link` -> `LinkDesign` -> `LinkInclude` -> `D1Link.vue`. |
| Dependencies & Usages | `A` | Runtime-уровень 2 (`Icon`); все зависимости актуальны. |
| Modernity vs Legacy | `A` | Vue 3.5+ / TS, чистый `transition-property: color, text-decoration-color`. |
| Component / Class / Hook Design | `A` | Единый стандарт `primary.high` (`0.92`) / `primary.medium` (`0.72`), `palette-color: primaryVariant` в `selected`, `&:focus-visible, &--focus`. |
| Security | `A` | Экранирование XSS-текста подтверждено в SSR и в браузере. |
| Accessibility & ARIA | `A` | `role="link"` на disabled/readonly href-ссылках, `axeLight: 0`, Dark `Selected` `5.11:1`, `prefers-reduced-motion: 0s / none`, `forced-colors`. |
| SSR & Isomorphism | `A` | `3/3` SSR-теста зелёные, без DOM-утечек. |
| Memory Safety | `A` | Чистый mount/unmount и стабильный `this.onClick`. |
| Bugs & Edge Cases | `A` | `readonly + iconTrailing` заблокирован в 3 движках и встроенном браузере (`0` срабатываний). |
| Unit & Storybook Tests | `A` | Vitest `23/23`, Storybook `8/8` (`0` предупреждений в `stderr`). |
| Project Rules | `A` | Все правила `AGENTS.md`, `ai-prompt.md`, `ai-memory.md` и `@dxtmisha/styles` соблюдены. |

---

## 2. Применённые исправления (`P1`–`P3` + системная унификация `packages/d1`)

1. **`P1` (`Link.ts:105-115`):** добавлен `...AriaStaticInclude.role('link')` при `!enabled.isEnabled` на ссылках с `href`/`to`; синхронизированы `Link.unit.test.ts`, `Link.ssr.test.ts`, `wikiDescriptionsLink.ts` и `D1Link.stories.ts`.
2. **`P1` (`Link.ts:62-70, 150-189`):** добавлены 6-й аргумент `extraTrailing` `() => ({ noPointerEvents: Boolean(this.props.readonly) })` и `protected readonly onClick` с блокировкой `readonly`; добавлен интеграционный тест в `Link.test.ts`.
3. **`P1` (Единый стандарт контраста и прозрачности по всему `packages/d1` — 15 исходных JSON + `npm --prefix packages/d1 run ui`):**
   - [`packages/d1/src/media/tokens/color.json`](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/media/tokens/color.json) -> `.d1-color--{primary, primaryVariant, warning, success, error}` (`primary.high` `0.92`) и `*Medium` (`primary.medium` `0.72`).
   - [`packages/d1/src/components/Ui/Link/properties.json`](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/Link/properties.json): `color-opacity`/`hover`/`active` -> `primary.high`, `readonly` -> `primary.medium`, `selected` -> `palette-color: {sys.palette.primaryVariant}`, `&:focus-visible, &--focus` -> `{outline.sm}`.
   - Выровнены на тот же стандарт `primary.high` (и `palette-color: {sys.palette.primaryVariant}` в `selected` у палитровых компонентов): `Alert`, `AlertLink`, `Badge`, `Button`, `Chip`, `ClockPeriod`, `CollageBar`, `Icon`, `Field`, `FieldMessage`, `Mask`, `Checkbox`, `Switch`.
4. **`P2` (`Link/style.scss`, `wikiStyle.ts`):**
   - В [`packages/constructor/src/constructors/Link/style.scss`](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Link/style.scss) добавлен `@include ui.mediaPrefersReducedMotion { transition: none !important; animation: none !important; }` и скорректирован порядок `&--selected` -> `@include ui.disabled` -> `&--focus` (по правилам `@dxtmisha/styles`).
   - В [`packages/wiki/src/media/props/wikiStyle.ts`](file:///Users/tung/Documents/GitHub/dxt-ui/packages/wiki/src/media/props/wikiStyle.ts) добавлено описание пропа `underline` (предупреждение `[WikiStorybook] underline not found` устранено).
5. **`P3` (`Link/properties.json`, `LinkInclude.ts`):**
   - В [`packages/constructor/src/constructors/Link/properties.json`](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Link/properties.json#L3) исправлен `transition-property` на `"color, text-decoration-color"`.
   - В [`packages/constructor/src/constructors/Link/LinkInclude.ts`](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Link/LinkInclude.ts#L40-L49) применены `isFilledOrNumber` / `isFilled` + тест на пустые строки в `LinkInclude.test.ts`.

---

## 3. Оставшиеся замечания (`P0`–`P3`)

- **`[P3]` Информационно:** статусный класс `d1-link--icon` в [`Link.ts`](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Link/Link.ts#L139-L145) намеренно сохранён для обратной совместимости с тестами, Storybook и производными темами. Внутристрочные ссылки `Size XS` (`16px`) / `Size SM` (`20px`) сохраняют компактную высоту строки по исключению WCAG 2.5.8 (Inline Exception).

---

## 4. Итоговые проверки после исправлений

| Проверка | Результат | Детали |
| --- | :---: | --- |
| `npx vitest run packages/constructor/src/constructors/Link` | ✅ | `5/5` файлов, `23/23` тестов |
| `npm --prefix packages/storybook run test-storybook -- ../d1/src/components/Ui/Link/D1Link.stories.ts` | ✅ | `8/8` тестов, `0` предупреждений в `stderr` |
| `npx eslint packages/constructor/src/constructors/Link packages/d1/src/components/Ui/Link ...` | ✅ | `0` ошибок |
| `npm --prefix packages/constructor exec -- tsc --noEmit` & `vue-tsc --noEmit` | ✅ | `0` ошибок |
| Сборка `packages/wiki`, `packages/constructor`, `packages/d1` | ✅ | `0` ошибок (`d1` собран с `NODE_OPTIONS="--max-old-space-size=8192"`) |
| Кросс-браузерный регресс (`test-report.md`) | ✅ | `22 ✅ / 3 ⚠️ / 0 ❌` (Chrome `159`, Firefox `162`, WebKit `27.2` + встроенный браузер) |
