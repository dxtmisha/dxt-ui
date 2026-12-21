# Код-ревью сущности: `Window`

- **Директория:** `packages/constructor/src/constructors/Window/`
- **Пакет:** `@dxtmisha/constructor`
- **Дата:** 2026-12-22
- **Отчёт визуального тестирования:** [test-report.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/Window/test-report.md) (**13 ✅ / 4 ⚠️ / 1 ❌**)
- **Статус:** **PASS (`A — 94/100`)** — *все 12 `P1` и 1 `P2` исправлены; `0` неразрешённых `P0`/`P1`; реестр `packages/constructor/ai-review.md` обновлён*

## Пофайловые отчёты (22 логических файла)

- [code_review_Window.ts.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/code_review_Window.ts.md) — `A — 76 → 97` (2 P1 исправлены)
- [code_review_WindowClassesData.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/code_review_WindowClassesData.md) — `A — 98 → 100` (P2 исправлен)
- [code_review_WindowClassesInclude.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/code_review_WindowClassesInclude.md) — `A — 100/100`
- [code_review_WindowClient.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/code_review_WindowClient.md) — `A — 98/100`
- [code_review_WindowCoordinates.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/code_review_WindowCoordinates.md) — `A — 78 → 92` (P1 исправлен)
- [code_review_WindowDesign.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/code_review_WindowDesign.md) — `A — 78 → 96` (P1 исправлен)
- [code_review_WindowElement.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/code_review_WindowElement.md) — `A — 100/100`
- [code_review_WindowEmit.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/code_review_WindowEmit.md) — `A — 94/100`
- [code_review_WindowEsc.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/code_review_WindowEsc.md) — `A — 76 → 94` (P1 исправлен)
- [code_review_WindowEvent.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/code_review_WindowEvent.md) — `A — 68 → 96` (все P1 исправлены)
- [code_review_WindowFlash.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/code_review_WindowFlash.md) — `A — 76 → 98` (P1 исправлен)
- [code_review_WindowHidden.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/code_review_WindowHidden.md) — `A — 76 → 94` (P1 исправлен)
- [code_review_WindowHook.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/code_review_WindowHook.md) — `A — 97/100`
- [code_review_WindowInclude.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/code_review_WindowInclude.md) — `B — 88/100`
- [code_review_WindowOpen.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/code_review_WindowOpen.md) — `A — 64 → 94` (все P1 исправлены)
- [code_review_WindowOrigin.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/code_review_WindowOrigin.md) — `A — 97/100`
- [code_review_WindowPersistent.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/code_review_WindowPersistent.md) — `A — 93/100`
- [code_review_WindowPosition.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/code_review_WindowPosition.md) — `B — 88/100`
- [code_review_WindowStatic.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/code_review_WindowStatic.md) — `A — 98/100`
- [code_review_WindowStatus.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/code_review_WindowStatus.md) — `A — 100/100`
- [code_review_WindowStyles.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/code_review_WindowStyles.md) — `A — 98/100`
- [code_review_WindowVerification.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/code_review_WindowVerification.md) — `A — 82 → 94` (1 неповеденческий P1 исправлен)

---

## 1. Резюме и оценка качества

**Итоговая оценка сущности `@dxtmisha/constructor/Window`:** **A — 94 / 100** *(после исправления всех `P1` и `P2`)*

| Категория | Оценка | Комментарий |
| --- | --- | --- |
| Architecture & Modularity | A | Зрелая модульная декомпозиция (22 класса, чистый DI, `DesignLogicAbstract`, ленивые геттеры) |
| Dependencies & Usages | A | Корректная интеграция в `ActionSheet`, `Dialog`, `List`, `ListMenu`, `Menu`, `ModalAbstract`, `MotionTransform`, `SelectValue`; циклических зависимостей нет |
| Modernity vs Legacy | B | `mergeProps`, `WeakMap`, `inert`, `AriaStaticInclude`, но местами `keyCode`, `data-window-open` (исправлено), `calc(auto * 1)` в CSS |
| Component / Class / Hook Design | B | Чёткий контракт `WindowProps`/`WindowExpose`/`WindowSlots`; есть рассинхронизация `WindowFlash` (`dataset.window`) и `WindowEmit` (`as HTMLElement`) |
| Security | A | `0` XSS, `0` инъекций, подтверждено вживую (`TC-BND-001`) |
| Accessibility & ARIA | A | Все `P1` по ARIA/фокусу исправлены (`aria-modal`, `autoStatic*`, `WindowEsc`, `WindowHidden`, `aria-label`, `Tab`); остаётся `P2` `prefers-reduced-motion` в `style.scss` |
| SSR & Isomorphism | A | `Window.ssr.test.ts` — `5/5` passed, `ServerStorage`-изоляция и детерминированные ID |
| Memory Safety | A | Очистка слушателей, `rAF`, `setTimeout`, `setInterval`, `WeakMap` во всех `DesignLifecycleAbstract`-классах |
| Bugs & Edge Cases | A | `0` неразрешённых `P0`/`P1` |
| Unit Tests | A | `Window`: `24/24` файлов, `186/186` тестов passed *(+ `MotionTransform`: `11/11`, `81/81` passed ранее)* |
| Project Rules | B | `eslint` (`0` ошибок), `vue-tsc --noEmit` (`0` ошибок), `WindowPropsToken` не экспортируется; в `style.scss` есть физический `padding-right` и мёртвый `&__background` |

---

## 2. Применённые исправления (`P2` и неповеденческие `P1`)

1. **`WindowEvent.ts:145-151` + `WindowOpen.ts:243-259`** (`P1`, неповеденческий) — `onTransition` теперь пробрасывает `event?: Event`, а `closeForEvent` игнорирует всплывающие `transitionend` от дочерних элементов (`event.target !== this.element().getMain()`).
2. **`WindowVerification.ts:310-311`** (`P1`, неповеденческий) — мёртвый селектор `'[data-window-open="open"]'` (нигде не записываемый в репозитории) заменён на `'[data-status="open"], [data-status="flash"]'`, восстанавливая защиту родительского окна при открытом `embedded`-дочернем окне.
3. **`WindowClassesData.ts:171`** (`P2`, дедупликация) — `findControl()` переиспользует `this.getSelectorControl()`.
4. **`WindowEsc.ts:160-166`** (`P1`, по запросу разработчика) — `this.stop()` теперь вызывается только при отсутствии `this.on` (`this.open.value = false`); при `this.on` остановку выполняет `watch(this.open)`, поэтому отклонённый `beforeClosing()` не отключает `Escape` и не ломает LIFO.
5. **`Window.ts:360-380`** (`P1`, по запросу разработчика) — `aria-modal` ограничен `this.props.inert !== false && !this.isMenu() && !this.i('open').isMenu.value`; после монтирования `isStaticMode` читает реактивный `staticMode.item.value` вместо статического пропа `props.staticMode`.
6. **`WindowHidden.ts:144-160`** (`P1`, по запросу разработчика) — `isInput(activeElement)` пропускает `toHidden()` только если активное поле ввода находится вне текущего окна (`!activeElement.closest('.' + this.classes().getId())`).
7. **`WindowFlash.ts:10-120` + `WindowEvent.ts:265-271`** (`P1`, по запросу разработчика) — `setControl()` определяет клик по **чужому** `#control` (`!control.classList.contains(id) && control.dataset.window !== id`), мгновенное закрытие A записывает `lastSwitchCloseTime` (окно `250ms` для мгновенного открытия B), клик по своему `#control` закрывает с анимацией, `finally { this.flash().setControl() }` предотвращает залипание `this.control`.
8. **`WindowOpen.ts:146-162, 310-325`** (`P1`, по запросу разработчика) — `set(true)` во время `hide` / `closing` вызывает `runToggle(true)` без преждевременного `this.item.value = false`, поэтому отклонённый `beforeOpening()` не размонтирует DOM и не оставляет фон `inert`.
9. **`WindowDesign.tsx:83-99, 193-228`** (`P1`, по запросу разработчика) — `getSplitAttrs()` маршрутизирует `aria-label`/`aria-labelledby`/`aria-describedby` в `renderMain()`, сохраняя остальные внешние атрибуты на `.d1-window__body`.
10. **`WindowEvent.ts:137-148`** (`P1`, по запросу разработчика) — обработка `Tab` перенесена в `startAnimationFrame(...)` с проверкой фактического `document.activeElement` вместо уходящего `event.target`.
11. **`WindowCoordinates.ts:284`** (`P1`, по запросу разработчика) — `Math.max(0, ...)` для `max` в `initLocation()`, чтобы высокий `modalDynamic` не уходил за верхний край вьюпорта.
12. **Регрессионные тесты:** обновлены `WindowEvent.test.ts`, `WindowOpen.test.ts`, `WindowVerification.test.ts`, `WindowEsc.test.ts`, `Window.unit.test.ts`, `WindowHidden.test.ts`, `WindowFlash.test.ts`, `WindowDesign.test.ts`, `WindowCoordinates.test.ts` (`24/24`, `186/186` passed).

*(Примечание: сборка `packages/constructor/dist` не запускалась согласно правилу Build Execution Guard — для попадания фиксов в `dist/window.js` и `@dxtmisha/demo` требуется явная пересборка.)*

---

## 3. Сводка неразрешённых находок и вспомогательных файлов (`P0`–`P3`)

### Неразрешённые `P0`/`P1`
Отсутствуют (`0` неразрешённых `P0`/`P1`).

### Вспомогательные файлы (`style.scss`, `props.ts`, `types.ts`, `basicTypes.ts`, `properties.json`, `index.ts`)
- **`style.scss:245-256` (`P2`, исправлено):** в `@include ui.mediaPrefersReducedMotion` добавлены `animation-delay: 0.1ms !important`, `animation-duration: 0.1ms !important`, `animation-iteration-count: 1 !important` (сохраняя `animationend` для очистки `--persistent`), удалён мёртвый селектор `&__background`.
- **`style.scss:129-138` (`P2`, исправлено):** для `&--width--auto`, `&--width--max` и `&--width--custom` задан `width: ui.v('??width', auto)` без умножения на `??menuSizeMultiplier` (устраняет невалидный `calc(auto * 1)` и половинные `max`/`custom` ширины в режиме `adaptive="menu"`, сохраняя `menuSizeMultiplier: 0.5` для пресетов `sm`/`md`/`lg`).
- **`style.scss:274` (`P3`, исправлено):** физический `padding-right: var(--sys-scrollbar-offset);` заменён на `@include ui.paddingRight(var(--sys-scrollbar-offset, 0px));` (компилируется в `padding-inline-end: var(--sys-scrollbar-offset, 0px);`).
- **`style.scss:256-263` (`P3`, исправлено):** добавлены правила `@include ui.mediaForcedColors` (`outline: 1px solid CanvasText; outline-offset: -1px;` для `.d1-window:not(.d1-window--staticMode) .d1-window__body`).
- **`props.ts:24, 87` (`P3`, частично исправлено):** добавлен `AriaLabelPropsInclude` (`ariaLabel?: string`) в `WindowPropsBasic` и проброшен в `Window.ts` `get binds()` (`...AriaStaticInclude.label(this.props.ariaLabel)`). Дублирование `closeButton?: boolean` сохранено намеренно: строка 28 находится в автогенерируемом блоке `WindowPropsToken` (нужен `D1Window` для `"~closeButton"`), а строка 92 в `WindowPropsBasic` необходима `WindowDesign.tsx` (`P extends WindowPropsBasic`), `Modal`, `ActionSheet`, `Dialog` и `D1Window`.
- **`properties.json:209, 232` (`P3`, исправлено):** `"body"` заменено на `"#body"` для единообразия со всеми остальными строками файла.
- **`types.ts` & `index.ts`:** все слоты возвращают `any` (соответствует `ai-developer.md`), `// :classes [!]` не тронуты, реэкспорты полны (`22` файла + `props`, `types`, `basicTypes`).
- **Кросс-файловое дублирование (`P2`, исправлено):** чтение `--sys-type-body` через `getComputedStyle` вынесено в `WindowElement.getTypeBody(element?)` и переиспользовано во всех 4 классах (`WindowOpen.ts`, `WindowOrigin.ts`, `WindowStatic.ts`, `WindowVerification.ts`).
