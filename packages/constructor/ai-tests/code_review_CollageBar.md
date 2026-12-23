# Code Review (Entity): `CollageBar` (`@dxtmisha/constructor` + `@dxtmisha/d1`)

- **Сущность:** `CollageBar` / `D1CollageBar`
- **Файлы:**
  - [CollageBar.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/CollageBar/CollageBar.ts) ([отчёт](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/code_review_CollageBar.ts.md))
  - [CollageBarDesign.tsx](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/CollageBar/CollageBarDesign.tsx) ([отчёт](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/code_review_CollageBarDesign.md))
  - [CollageBarInclude.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/CollageBar/CollageBarInclude.ts) ([отчёт](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/code_review_CollageBarInclude.md))
  - Вспомогательные: `basicTypes.ts`, `props.ts`, `types.ts`, `index.ts`, `properties.json`, `style.scss`, `D1CollageBar.vue`, `D1CollageBar/properties.json`, `D1CollageBar/styleToken.scss`
- **Дата:** 2026-12-23
- **Статус:** Завершено (после исправления обоих `P1` и `P2`, пересборки и повторного теста — `0` нерешённых `P0`/`P1`; `ai-review.md` обновлён)

## 1. Executive Summary & Quality Score

- **Итоговая оценка сущности:** **78 / 100 → 98 / 100 (Grade A)**
- Все 34/34 unit/integration/SSR-теста, ESLint (`0` ошибок/предупреждений), сборка `@dxtmisha/constructor` и `@dxtmisha/d1` (`exit 0`) и повторное тестирование в `Chrome/160.0.8195.19` прошли успешно: **12 ✅ / 1 ⚠️ / 0 ❌**.
- Оба `P1`-дефекта (`index` fallback и контраст Dark mode `3.06:1 → 15.06:1`) исправлены и подтверждены в браузере.

| Категория | Оценка | Комментарий |
| --- | --- | --- |
| Architecture & Modularity | A | Чистое разделение `CollageBar` / `CollageBarDesign` / `CollageBarInclude` |
| Dependencies & Usages | A | Используется в `CollageItem`, корректный barrel `index.ts` |
| Modernity vs Legacy | A | Строгий TS, `import type` исправлен в `CollageBarDesign.tsx` |
| Component / Class / Hook Design | A | `index` пробрасывается в `button` `extra` и `toBinds()` |
| Security | A | XSS-строки отображаются как текст без инъекций `<img>`/`<script>` |
| Accessibility & ARIA | A | Контраст Dark mode `15.06:1`, Light selected `7.02:1` / `5.01:1` |
| SSR & Isomorphism | A | 2/2 SSR-теста зелёные, нет DOM-утечек |
| Memory Safety | A | Mount/unmount чистый, нет таймеров/слушателей |
| Bugs & Edge Cases | A | `event-index` эмитит `{"type":"click","value":"bar-index-99"}` |
| Unit Tests | A | 5/5 файлов (34/34 тестов) с проверкой `index` |
| Project Rules | A | `properties.json`, системные метки `// :classes [!]` / `// :style [!]` соблюдены |

## 2. Applied Immediate Fixes (`P2` & Non-Behavioral `P1`)

- **[CollageBarDesign.tsx:10-19](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/CollageBar/CollageBarDesign.tsx#L10-L19)** — `P2`: `import { type ... }` → `import type { ... }`.
- **[CollageBar.ts:59-65](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/CollageBar/CollageBar.ts#L59-L65)** — `P1-1`: добавлен `index: this.props.index` в `button` `extra`.
- **[CollageBarInclude.ts:143-147](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/CollageBar/CollageBarInclude.ts#L143-L147)** — `P1-1`: добавлен `index: props.index` в `toBinds()`.
- **[D1CollageBar/properties.json](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/CollageBar/properties.json)** и **[styleToken.scss](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/CollageBar/styleToken.scss)** — `P1-2`: фиксированный оверлей `slate-50` / `slate-950` для `~top`/`~bottom` и сохранение `onPrimary` для `~selected ~top`/`~bottom`.

## 3. Detailed Findings & Bugs (`P0`–`P3`)

- Нерешённых `P0`/`P1` нет.

### `P2` — Физические `left`/`right` в `CollageBar/style.scss`

- **Место:** [style.scss:32-33](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/CollageBar/style.scss#L32-L33)
- Симметричные `right: 0; left: 0;` работают корректно в LTR и RTL, но по стилю `@dxtmisha/styles` лучше использовать логический `inset-inline: 0;` (или `@include ui.inset`).

### `P3` — Наследование `transition-duration: 0.15s` у `D1Button` при `prefers-reduced-motion: reduce`

- При `prefers-reduced-motion: reduce` сам `.d1-collageBar` имеет `transitionDuration: 0s`, а вложенный `.d1-collageBar__button` (`D1Button`) сохраняет `0.15s` — относится к `D1Button`, не к `CollageBar`.
