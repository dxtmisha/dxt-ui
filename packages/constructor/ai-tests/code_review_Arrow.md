# Код-ревью сущности: `Arrow`

## 1. Executive Summary & Quality Score

- **Сущность:** `packages/constructor/src/constructors/Arrow/` (+ `D1Arrow.vue`, `properties.json`, `style.scss`, `props.ts`, `types.ts`, `basicTypes.ts`, `index.ts`)
- **Итоговая оценка:** **A — 100/100** (initial: `90` → post-fix: `100`, все `P1`, `P2` и отмеченные `P3` исправлены)
- **Статус:** **PASS (Fast Track)** — открытых `P0`/`P1` нет.
- **Покрытие файлами (1 компонент + 8 классов, все в лимите 8/12):**
  - [code_review_Arrow.ts.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/code_review_Arrow.ts.md) — **A (100/100)**
  - [code_review_ArrowDesign.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/code_review_ArrowDesign.md) — **A (100/100)**
  - [code_review_ArrowElement.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/code_review_ArrowElement.md) — **A (90 → 100/100)**
  - [code_review_ArrowElementTarget.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/code_review_ArrowElementTarget.md) — **A (100/100)**
  - [code_review_ArrowEvent.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/code_review_ArrowEvent.md) — **A (88 → 100/100)**
  - [code_review_ArrowInclude.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/code_review_ArrowInclude.md) — **A (100/100)**
  - [code_review_ArrowParent.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/code_review_ArrowParent.md) — **A (95 → 100/100)**
  - [code_review_ArrowPosition.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/code_review_ArrowPosition.md) — **A (94 → 100/100)**
  - [code_review_ArrowTheme.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/code_review_ArrowTheme.md) — **A (85 → 100/100)**
- **Автоматические проверки и сборка после правок:**
  - `vitest`: **11/11 файлов, 115/115 тестов пройдено**
  - `eslint`: **0 ошибок** (`packages/constructor/src/constructors/Arrow`, `DemoArrowPage.vue`)
  - `vue-tsc -p packages/constructor/tsconfig.json --noEmit`: **0 ошибок**
  - `build`: `@dxtmisha/constructor` и `@dxtmisha/d1` (`19.26s`, `NODE_OPTIONS=--max-old-space-size=8192`) собраны успешно

| Категория | Оценка | Комментарий |
| --- | --- | --- |
| Architecture & Modularity | A | Чистая модульная архитектура: `ArrowDesign` → `Arrow` → 6 ленивых подклассов + `ArrowInclude` для встраивания в `Tooltip`. |
| Dependencies & Usages | A | Внутри репозитория используется только `Tooltip` (`ArrowInclude` + `D1Arrow`). Циклических импортов нет. |
| Modernity vs Legacy | A | TS 5, `shallowRef`/`triggerRef`, `onCleanup`, `{ passive: true, capture: true }` на `scroll`/`resize`. |
| Component / Class / Hook Design | A | Системные метки `properties.json` / `types.ts` / `props.ts` / `ArrowDesign.tsx` синхронны; DI везде соблюдён. |
| Security | A | Нет `v-html`, `innerHTML`, `eval`, прототипов или пользовательских RegExp. |
| Accessibility & ARIA | A | Все 27 стрелок на демо имеют `aria-hidden="true"` и не попадают в Tab-порядок. |
| SSR & Isomorphism | A | В SSR рендерит `<!---->` без обращений к `window`/`document`; усилена защита `isDomRuntime()` в `ArrowElement.getRectUnscaled()`. |
| Memory Safety | A | Везде используется `DesignLifecycleAbstract.stopAll()`, `cancelAnimationFrame` и отключение `MutationObserver`/`ResizeObserver`/`matchMedia`. |
| Bugs & Edge Cases | A | Исправлены `ArrowTheme`, `ArrowElement`, `ArrowParent`, `ArrowEvent` и `ArrowPosition` (`clipPath` в одном кадре). |
| Unit Tests | A | 114 тестов покрывают все контракты, включая асимметричные границы, non-bubbling `scroll`, `matrix3d` и синхронный `clipPath`. |
| Project Rules | A | Двуязычный JSDoc, отсутствие `any` и сокращений, корректное разделение `basicTypes.ts` / `types.ts` / `props.ts` / `ArrowConstructors`. |

## 2. Applied Immediate Fixes (`P2` & Non-Behavioral `P1`)

1. **`ArrowTheme.ts:75-96` (`P1`, без изменения намеренной логики/API)** — временное снятие `data-arrow="border"` в `try/finally` внутри `getSnapshot()` для чтения реального `borderColor` при смене темы (+ регрессионный тест в `ArrowTheme.test.ts`).
2. **`ArrowElement.ts:133` (`P1`, SSR-защита без изменения логики)** — добавлена проверка `!isDomRuntime()` перед `getComputedStyle(parent)` в `getRectUnscaled()` (+ регрессионный тест в `ArrowElement.test.ts`).
3. **`ArrowParent.ts:141-143` (`P2`, мёртвый код)** — удалена избыточная ветка `else { delete nextParent.dataset.arrow }`, дублирующая строку 129.
4. **`ArrowPosition.ts:105-107` (`P2`, гигиена типов)** — убран избыточный optional chaining `this.parent()?.borderWidth` / `this.parent()?.isBorder?.()`.
5. **`ArrowEvent.ts:109` (`P1`, по подтверждению разработчика)** — добавлены опции `{ passive: true, capture: true }` для `EventItem(window, ['scroll', 'resize'], this.update, ...)` (+ тест на non-bubbling `scroll` в `ArrowEvent.test.ts` и визуальный кейс `TC-INT-006` в `DemoArrowPage.vue`).
6. **`ArrowParent.ts` + `Arrow.ts` + `style.scss` (`P2`, Вариант 1)** — реализована полноценная поддержка асимметричного `borderWidth` по всем 4 сторонам (`borderWidthTop/Right/Bottom/Left`, `sys.arrow.borderWidth` по `--direction--*`, `increaseX/increaseY` и `isBorder()` по сторонам `> 0`) (+ тесты в `ArrowParent.test.ts` и `Arrow.unit.test.ts`).
7. **`ArrowPosition.ts:80-91, 175-232` (`P2`)** — `initClipPath()` переведён на аналитический расчёт без второго `rAF` (атомарное обновление с `direction`/`shift`).
8. **`style.scss:76` (`P3`)** — добавлен `border-style: inherit;` для `&__border`.
9. **`properties.json`, `types.ts`, `ArrowDesign.tsx`, `ArrowDesign.test.ts` (`P3`)** — удалены неиспользуемые подклассы `#mask` и `#borderHidden`.
10. **`ArrowElement.ts:141` (`P3`)** — добавлено отсечение единичного `matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0,`.
11. **`DemoArrowPage.vue` (`P3`)** — задан `tag-header="h2"` для всех `<D1Group>` (исправлена иерархия `<h1> → <h2>`).
12. **`ArrowPosition.ts:301-312` (`P3`)** — добавлено центрирование `axisSize / 2` при `axisSize <= min * 2` (+ тест в `ArrowPosition.test.ts`).
13. **`ArrowParent.ts:191` (`P3`)** — `--<name>-sys-height` теперь записывается с `px` (`` `${this.elementItem().height}px` ``), обновлены `Arrow.test.ts` и `ArrowParent.test.ts`.
14. **`style.scss:118` (`P3`)** — добавлен fallback `50%` для `ui.v('??sys.shift', 50%)`.

## 3. Detailed Findings & Bugs (`P0`–`P3`)

### Вспомогательные файлы и `P3` замечания
- **`ArrowEvent.ts:99-102` vs `ArrowPosition.ts:114-120` (`P3`)**: при `position="auto"` на `this.element` создаются два отдельных `ResizeObserver`.
