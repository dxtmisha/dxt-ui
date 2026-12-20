# Код-ревью сущности: `Actions`

- **Директория:** `packages/constructor/src/constructors/Actions/`
- **Пакет:** `@dxtmisha/constructor`
- **Дата:** 2026-12-20
- **Связанные пофайловые отчёты:**
  - [code_review_ActionsInclude.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/code_review_ActionsInclude.md) (`A — 97/100`, Fast Track)
  - [code_review_Actions.ts.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/code_review_Actions.ts.md) (`A — 99/100`, `P1` исправлен)
  - [code_review_ActionsDesign.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/code_review_ActionsDesign.md) (`A — 99/100`, `P3` исправлен)
- **Отчёт визуального тестирования:** [test-report.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/Actions/test-report.md) (**17 ✅ / 0 ⚠️ / 0 ❌**)
- **Статус:** **PASS (`A — 99/100`)**

---

## 1. Резюме и оценка качества

**Итоговая оценка сущности `@dxtmisha/constructor/Actions`:** **A — 99 / 100** *(все `P1`, `P2` и `P3` устранены и подтверждены в браузере)*

| Категория | Оценка | Комментарий |
| --- | --- | --- |
| Architecture & Modularity | A | Чистое разделение `Actions` / `ActionsDesign` / `ActionsInclude`; `isBlock()` вынесен в `Actions` |
| Dependencies & Usages | A | `ActionsPropsInclude` очищен от двойного `ConstrBind<...>` |
| Modernity vs Legacy | A | `mergeProps`, чистые фабрики, `as const` |
| Component / Class / Hook Design | A | Единый `renderItems()`, корректная композиция `onClick` (`emit + buttonAttrs + item`) |
| Security | A | XSS безопасно экранируется (`0` внедрённых тегов) |
| Accessibility & ARIA | A | `role="group"` по умолчанию; `align="block"` использует `column` с DOM-порядком `['Apply', 'Cancel']` === визуальному |
| SSR & Isomorphism | A | `Actions.ssr.test.ts` — `7/7` passed |
| Memory Safety | A | Нет слушателей и таймеров |
| Bugs & Edge Cases | A | `paddingByIndent` стоит перед `padding` в `Actions`, `Bars`, `Cell` (D1); пустой `<D1Actions />` без лишнего `spacer` |
| Unit Tests | A | `Actions` + `Bars` + `Cell`: **16/16 файлов, 123/123 тестов passed** |
| Project Rules | A | `eslint` и `vue-tsc` (`constructor`, `d1`, `demo`) — `0` ошибок |

---

## 2. Применённые исправления

1. **`P1` (`props.ts`):** добавлен `role: 'group'` в `defaultsActions` (`TC-A11Y-001` — `✅`).
2. **`P1` (`basicTypes.ts`):** `actionsList?: Actions['list']` и `actionsSecondary?: Actions['listSecondary']`.
3. **`P2` (`d1`: `Actions`, `Bars`, `Cell` `properties.json`):** `~paddingByIndent` перенесён перед `~padding`, у `Cell` убран `"_default": "none"` (`TC-VIS-003` — `padding="lg"` даёт **`80px`**).
4. **`P2` (`Actions/properties.json`, `Actions.ts`, `ActionsDesign.tsx`):** `column-reverse` → `column`, добавлен `Actions.isBlock()` и разворот списка кнопок `[...list].reverse()` для `align="block"` (`TC-VIS-002` — `✅`).
5. **`P3` (`ActionsDesign.tsx`):** `renderSpacer()` рендерит `.d1-actions__spacer` только при `this.item.isList() || this.item.isSecondary()` (пустой `<D1Actions />` без spacer, выравнивание одиночного списка `right`/`left` сохранено — `TC-VIS-001` — `✅`).
