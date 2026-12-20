# Код-ревью сущности: `Actions`

- **Директория:** `packages/constructor/src/constructors/Actions/`
- **Пакет:** `@dxtmisha/constructor`
- **Дата:** 2026-12-20
- **Связанные пофайловые отчёты:**
  - [code_review_ActionsInclude.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/code_review_ActionsInclude.md) (`A — 97/100`, Fast Track)
  - [code_review_Actions.ts.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/code_review_Actions.ts.md) (`C — 86/100`, Frozen на `P1` A11Y)
  - [code_review_ActionsDesign.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/code_review_ActionsDesign.md) (`A — 98/100`, Fast Track)
- **Отчёт визуального тестирования:** [test-report.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/Actions/test-report.md) (**15 ✅ / 2 ⚠️ / 0 ❌**)
- **Статус:** **FROZEN (`B — 84/100`, 2 `P1` требуют подтверждения)**

---

## 1. Резюме и оценка качества

**Итоговая оценка сущности `@dxtmisha/constructor/Actions`:** **B — 84 / 100** *(база `100`, −`10` `P1` A11Y `role=null` с `aria-label`, −`4` `P2` `paddingByIndent` перекрывает `padding` в D1 и `column-reverse` в `align="block"`, −`2` `P3` `ConstrBind<Actions['list']>` и лишний DOM-spacer)*

| Категория | Оценка | Комментарий |
| --- | --- | --- |
| Architecture & Modularity | A | Чистое разделение `Actions` / `ActionsDesign` / `ActionsInclude` |
| Dependencies & Usages | A | Переиспользуется в `ActionSheet`, `Alert`, `Modal`, `Placeholder`, `SnackbarItem` |
| Modernity vs Legacy | A | `mergeProps`, чистые фабрики, `as const` |
| Component / Class / Hook Design | A | Единый `renderItems()`, корректная композиция `onClick` (`emit + buttonAttrs + item`) |
| Security | A | XSS безопасно экранируется (`0` внедрённых `<img>`/`<script>`) |
| Accessibility & ARIA | C | `role=null` при `aria-label="Actions"` по умолчанию; `column-reverse` меняет визуальный порядок относительно DOM/Tab |
| SSR & Isomorphism | A | `Actions.ssr.test.ts` — `7/7` passed |
| Memory Safety | A | Нет слушателей и таймеров |
| Bugs & Edge Cases | B | В D1 `.d1-actions--paddingByIndent` перекрывает `padding="sm/md/lg/y*"`; пустые лейблы `''`/`'   '` схлопываются без `min-width` |
| Unit Tests | A | `5/5` файлов, `42/42` тестов passed |
| Project Rules | A | `eslint` и `vue-tsc` (`constructor`) — `0` ошибок |

---

## 2. Применённые автоматические исправления

Автоматические исправления не применялись — ревью выполнено в режиме аудита; указанные `P1`/`P2` затрагивают публичный контракт/стили D1 и требуют подтверждения.

---

## 3. Подробные замечания и баги (`P0`–`P3`)

### `P1` — `Actions.ts:110-115` / `props.ts:58-65` — `aria-label="Actions"` на generic `<div>` без `role`
- **Факт (браузер):** `<D1Actions :list="listBasic" />` рендерится с `role=null` и `aria-label="Actions"` (аналогично при `textActions`).
- **Рекомендация:** добавить `role: 'group'` в `defaultsActions` либо выводить `aria-label` только при заданном `role`.

### `P1` — `basicTypes.ts:36-38` — двойное оборачивание `ConstrBind<Actions['list']>`
- **Факт:** `Actions['list']` уже имеет тип `ConstrBind<Button>[] | undefined`, поэтому `ConstrBind<Actions['list']>` оборачивает массив в `ConstrBind<...>`.
- **Рекомендация:** заменить на `actionsList?: Actions['list']` и `actionsSecondary?: Actions['listSecondary']`.

### `P2` — `packages/d1/src/components/Ui/Actions/properties.json:4-11` — `paddingByIndent` (default `true`) перекрывает `padding`
- **Факт (браузер):** `<D1Actions padding="lg" />` без `:paddingByIndent="false"` имеет высоту `64px` (`8px` V / `16px` H) вместо `80px` (`16px` V / `20px` H), так как `.d1-actions--paddingByIndent` объявлен в CSS после `.d1-actions--padding--*`.

### `P2` — `properties.json:19-28` — `flex-direction: column-reverse` в `align="block"` и `flexible`
- **Факт (браузер):** DOM/Tab-порядок `[Cancel, Apply]`, а визуальный порядок — `Apply` сверху, `Cancel` снизу (расхождение визуального и клавиатурного порядка WCAG 1.3.2 / 2.4.3).

### `P3` — `ActionsDesign.tsx:206-208` — `.d1-actions__spacer` рендерится всегда
- **Рекомендация:** рендерить spacer только при `this.item.isList() && this.item.isSecondary()`.
