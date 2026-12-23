# Код-ревью сущности: `Window`

- **Директория:** `packages/constructor/src/constructors/Window/`
- **Пакет:** `@dxtmisha/constructor`
- **Дата:** 2026-12-22
- **Отчёт визуального тестирования:** [test-report.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/Window/test-report.md) (**24 ✅ / 3 ⚠️ / 0 ❌** — перепроверено после финальной пересборки всех 8 пакетов в Chromium, Chrome `159` CDP и Apple Safari `27.2` WebKit)
- **Статус:** **PASS (`A — 95/100`)** — *все `P1` (включая `WindowOpen.closeForEvent`, защиту `Escape` под `closeOnEsc: false` / `persistent: true` и не-закрытие витрины `embedded` + JSDoc/wiki) исправлены; `0` неразрешённых `P0`/`P1`; реестр `packages/constructor/ai-review.md` обновлён*

## Пофайловые отчёты (22 логических файла)

- [code_review_Window.ts.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/code_review_Window.ts.md) — `A — 76 → 97` (ARIA, `staticMode`, `esc.conditions: !embedded`)
- [code_review_WindowClassesData.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/code_review_WindowClassesData.md) — `A — 98 → 100` (P2 исправлен)
- [code_review_WindowClassesInclude.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/code_review_WindowClassesInclude.md) — `A — 100/100`
- [code_review_WindowClient.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/code_review_WindowClient.md) — `A — 98/100`
- [code_review_WindowCoordinates.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/code_review_WindowCoordinates.md) — `A — 78 → 92` (P1 исправлен)
- [code_review_WindowDesign.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/code_review_WindowDesign.md) — `A — 78 → 96` (P1 исправлен)
- [code_review_WindowElement.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/code_review_WindowElement.md) — `A — 100/100`
- [code_review_WindowEmit.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/code_review_WindowEmit.md) — `A — 94/100`
- [code_review_WindowEsc.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/code_review_WindowEsc.md) — `A — 76 → 96` (`Protected Child` guard + `!embedded` + dynamic `active`)
- [code_review_WindowEvent.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/code_review_WindowEvent.md) — `A — 68 → 97` (`embedded` JSDoc + `P2` в `onGlobal`)
- [code_review_WindowFlash.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/code_review_WindowFlash.md) — `A — 76 → 98` (P1 исправлен)
- [code_review_WindowHidden.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/code_review_WindowHidden.md) — `A — 76 → 94` (P1 исправлен)
- [code_review_WindowHook.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/code_review_WindowHook.md) — `A — 97/100`
- [code_review_WindowInclude.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/code_review_WindowInclude.md) — `B — 88/100`
- [code_review_WindowOpen.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/code_review_WindowOpen.md) — `A — 64 → 96` (регрессионный фикс `__body` в `closeForEvent` + дедупликация `checkMenuType`)
- [code_review_WindowOrigin.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/code_review_WindowOrigin.md) — `A — 97 → 100` (делегирование `isMenuType()`)
- [code_review_WindowPersistent.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/code_review_WindowPersistent.md) — `A — 93/100`
- [code_review_WindowPosition.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/code_review_WindowPosition.md) — `B — 88/100`
- [code_review_WindowStatic.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/code_review_WindowStatic.md) — `A — 98 → 100` (делегирование `isStaticType()`)
- [code_review_WindowStatus.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/code_review_WindowStatus.md) — `A — 100/100`
- [code_review_WindowStyles.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/code_review_WindowStyles.md) — `A — 98/100`
- [code_review_WindowVerification.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/code_review_WindowVerification.md) — `A — 82 → 98` (`findChildTarget()` не-меню барьер + `embedded` + `[data-status]` + `isMenuType()`)

---

## Регресс 2026-12-23

Перечитаны все 22 логических файла. **Оценка: A — 94 / 100.** `vitest` по `Window` 200/200, `eslint` и `vue-tsc --noEmit` без ошибок.

### Исправлено
- **`WindowVerification.ts`, `isNotBlockChildren()`** | `P1` (без изменения задуманного поведения). Селектор `[data-status="open"]` совпадал не только с вложенными окнами, но и с раскрытой группой `List` и открытой `NavigationRail`: клик по фону переставал закрывать окно. Воспроизведено в Chrome на сборке до исправления и в `WindowVerification.test.ts` (тест падал, после правки проходит). После пересборки `constructor` и `d1` исправление подтверждено в Chrome.
```diff
-      && !body?.querySelector('[data-status="open"], [data-status="flash"]')
+      && !body?.querySelector(
+        `.${this.classes().getClassStatus(WindowStatusItem.open)}, .${this.classes().getClassStatus(WindowStatusItem.flash)}`
+      )
```

### Изменения после прошлого ревью (не закоммичены)
- `WindowEsc.ts`: окно с выключенным `active` больше не гасит `Escape`, его получает, например, список меню. Родительское окно по-прежнему не закрывается: проверка вершины стека стоит раньше.
- `Window.ts`, `WindowClassesData.findControls()`, `TabIndexInclude`: возврат фокуса на элемент управления, если до открытия фокус был на `body`.

### Открытые замечания
- **`P2`, `WindowOpen.toggle` / `runToggle`.** Клик по `#control` во время анимации закрытия не открывает окно снова, а сразу завершает закрытие (проверено при 8, 30 и 60 мс после `Escape`; при 120 мс окно открывается). `set(true)` в этот момент открывает. Исправление меняет поведение, поэтому не внесено.
- **`P3`, `WindowOpen.runToggle(true)`.** При повторном открытии во время закрытия `updateOldElement()` запоминает элемент внутри самого окна, и после следующего закрытия фокус может остаться на `body`. Выведено из кода, в браузере не воспроизводилось.
- **`P3`, `WindowPersistent`.** `animationend` от дочернего элемента всплывает и может раньше снять класс анимации. Выведено из кода.
- Одна аномалия из встроенной панели браузера (фокус на `.d1-window__body`, `aria-expanded` остаётся `true`) в headless Chrome не повторилась: 30 из 30 закрытий с задержками 0–200 мс прошли. Причина не установлена.

---

## 1. Резюме и оценка качества

**Итоговая оценка сущности `@dxtmisha/constructor/Window`:** **A — 95 / 100** *(после исправления всех `P1` и `P2`, включая регрессию `WindowOpen`, защиту `Escape` на `closeOnEsc: false` и контракт витрины `embedded`)*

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
| Bugs & Edge Cases | A | `0` неразрешённых `P0`/`P1` (`WindowOpen.closeForEvent`, защита `Escape` при `closeOnEsc: false`, контракт витрины `embedded`) |
| Unit Tests | A | `Window`: `24/24` файлов (`199/199` passed); смежные конструкторы `MotionTransform`/`Menu`/`Modal`/`Dialog`/`ActionSheet`/`ListMenu`/`Select`: итого `68/68` (`414/414` passed) |
| Project Rules | B | `eslint` (`0` ошибок), `vue-tsc --noEmit` (`0` ошибок), `WindowPropsToken` не экспортируется; в `style.scss` есть физический `padding-right` и мёртвый `&__background` |

---

## 2. Применённые исправления (`P2` и неповеденческие `P1`)

1. **`WindowEvent.ts:145-151` + `WindowOpen.ts:249-266`** (`P1`, неповеденческий) — `onTransition` пробрасывает `event?: Event`, а `closeForEvent` теперь разрешает `event.target === element.getMain() || event.target === element.getBody()` (ранее отсев только `getMain()` ломал закрытие `adaptive="menu"`, где `transitionend` испускает только `__body`), отфильтровывая всплытие из дочерних узлов. *(Также в `WindowEvent.ts:265-270` удалена недостижимая ветка `P2` `|| this.isTab(event as KeyboardEvent)` в `onGlobal`.)*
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
12. **Регрессионные тесты и финальные фиксы по подтверждению разработчика:**
    - `Window.ts:145-153` + `WindowEsc.ts:31-35, 61-71, 159-167`: `esc.conditions` принимает `!this.props.embedded`, `watch(open)` всегда ставит открытое окно в `activeEscStack`, а `listener()` проверяет `this.active` после `stopPropagation()` — `Protected Child (closeOnEsc: false / persistent: true)` больше не пропускает `Escape` к родителю, `embedded` не закрывается по `Escape`, и поддерживается динамическое переключение `closeOnEsc` (тесты `WindowEsc.test.ts` `9/9`, `Window.unit.test.ts` `21/21`, `Window.test.ts` `16/16`, `MotionTransform` `81/81`).
    - `props.ts:108-112` + `WindowEvent.ts:160-174` + `WindowVerification.ts:104-111` + `packages/wiki/src/media/props/wikiTechnical.ts:94-104`: зафиксирован и защищён режим витрины (`embedded`), который не закрывается кликами, `.close`, повторным `#control` или `Escape`.
    - `WindowVerification.ts:117-137, 206-211, 372-394`: выделен `findChildTarget()`, возвращающий ближайшего не-меню потомка (`Modal` и т.п.) при клике внутри более глубоких слоёв, чтобы меню `L1` не схлопывало открытую модалку `L2` при закрытии `L3` (`WindowVerification.test.ts` `13/13`, `Window.test.ts` `16/16`).
    - Итого: `Window` `24/24` (`199/199` passed), с учётом `MotionTransform`/`Menu`/`Modal`/`Dialog`/`ActionSheet`/`ListMenu`/`Select` — `68/68` (`414/414` passed), `eslint` `0`, `vue-tsc --noEmit` (`0` ошибок).
13. **`WindowElement.ts:1-213` + `Window.ts:130-136` + `WindowOpen.ts:395, 597` + `WindowOrigin.ts:65` + `WindowStatic.ts:112-114` + `WindowVerification.ts:264-266`** (`P2`, дедупликация по отчёту `WindowVerification`) — вся логика сопоставления `--sys-type-body` (`--MENU--`, `--MENU-WINDOW--`, `--STATIC--`) вынесена в `WindowElement.isMenuType()` и `WindowElement.isStaticType()` (`isTypeBodyMatch()`) с fallback на `props.adaptive` строго для собственного главного элемента окна (`element === this.getMain()`), без утечки на нестилизованные дочерние/чужие окна. Все 8 зависимых пакетов (`@dxtmisha/constructor`, `@dxtmisha/wiki`, `@dxtmisha/test`, `@dxtmisha/d1`, `@dxtmisha/cms`, `@dxtmisha/figma-style`, `@dxtmisha/figma-translate`, `@dxtmisha/demo`) пересобраны и перепроверены `eslint`, `vue-tsc --noEmit`, Vitest `68/68` (`414/414`) и живым регрессом (`TC-INT-008` клик по скриму `L3` в `Mixed Stack` теперь стабильно даёт `4 → 2` во всех браузерах).

---

## 3. Сводка неразрешённых находок и вспомогательных файлов (`P0`–`P3`)

### Неразрешённые `P0`/`P1`
Отсутствуют (`0` неразрешённых `P0`/`P1`). Все 22 логических файла `Window` внесены в [`packages/constructor/ai-review.md`](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-review.md); финальный браузерный прогон (`24 ✅ / 3 ⚠️ / 0 ❌`, Chromium + Google Chrome `159` CDP + Apple Safari `27.2` WebKit) завершён с `0` провалов и `0` ошибок консоли/сети.

### Вспомогательные файлы (`style.scss`, `props.ts`, `types.ts`, `basicTypes.ts`, `properties.json`, `index.ts`)
- **`style.scss:245-256` (`P2`, исправлено):** в `@include ui.mediaPrefersReducedMotion` добавлены `animation-delay: 0.1ms !important`, `animation-duration: 0.1ms !important`, `animation-iteration-count: 1 !important` (сохраняя `animationend` для очистки `--persistent`), удалён мёртвый селектор `&__background`.
- **`style.scss:129-138` (`P2`, исправлено):** для `&--width--auto`, `&--width--max` и `&--width--custom` задан `width: ui.v('??width', auto)` без умножения на `??menuSizeMultiplier` (устраняет невалидный `calc(auto * 1)` и половинные `max`/`custom` ширины в режиме `adaptive="menu"`, сохраняя `menuSizeMultiplier: 0.5` для пресетов `sm`/`md`/`lg`).
- **`style.scss:274` (`P3`, исправлено):** физический `padding-right: var(--sys-scrollbar-offset);` заменён на `@include ui.paddingRight(var(--sys-scrollbar-offset, 0px));` (компилируется в `padding-inline-end: var(--sys-scrollbar-offset, 0px);`).
- **`style.scss:256-263` (`P3`, исправлено):** добавлены правила `@include ui.mediaForcedColors` (`outline: 1px solid CanvasText; outline-offset: -1px;` для `.d1-window:not(.d1-window--staticMode) .d1-window__body`).
- **`props.ts:24, 87` (`P3`, частично исправлено):** добавлен `AriaLabelPropsInclude` (`ariaLabel?: string`) в `WindowPropsBasic` и проброшен в `Window.ts` `get binds()` (`...AriaStaticInclude.label(this.props.ariaLabel)`). Дублирование `closeButton?: boolean` сохранено намеренно: строка 28 находится в автогенерируемом блоке `WindowPropsToken` (нужен `D1Window` для `"~closeButton"`), а строка 92 в `WindowPropsBasic` необходима `WindowDesign.tsx` (`P extends WindowPropsBasic`), `Modal`, `ActionSheet`, `Dialog` и `D1Window`.
- **`properties.json:209, 232` (`P3`, исправлено):** `"body"` заменено на `"#body"` для единообразия со всеми остальными строками файла.
- **`types.ts` & `index.ts`:** все слоты возвращают `any` (соответствует `ai-developer.md`), `// :classes [!]` не тронуты, реэкспорты полны (`22` файла + `props`, `types`, `basicTypes`).
- **Кросс-файловое дублирование (`P2`, полностью исправлено):** чтение `--sys-type-body` через `getComputedStyle` и сопоставление режимов с fallback на `props.adaptive` (строго для собственного `getMain()`) централизованы в `WindowElement` (`getTypeBody`, `isMenuType`, `isStaticType`, `isTypeBodyMatch`) и переиспользованы во всех 4 классах (`WindowOpen.ts`, `WindowOrigin.ts`, `WindowStatic.ts`, `WindowVerification.ts`).

### Исправления 2026-12-23 по замечаниям `Window`
- Исправлено: повторное открытие во время закрытия; запасные таймеры для `transitionend` и `animationend`; пересчёт `location` при смене высоты тела; блокировка прокрутки по `documentElement.scrollHeight`; отрицательные координаты; `Shift+F10` для `contextmenu`; замена (а не смешивание) хуков `extra`/`windowAttrs`; необязательные `element`/`control` в `WindowEmitOptions`; кэш `slotData`; флаг заданных координат в `WindowClient`; `divider` только для `scrollbar`; значения по умолчанию `opening`/`closing`; `data-window-menu="modal"`.
- Не изменялось: прямое `this.i('open').item` в `parameters` (конструкторы `ModelInclude` и `WindowEsc` принимают `Ref`).
- Проверки: `212/212` тестов `Window`, `7221/7221` `constructor` и `d1`, ESLint и `vue-tsc` без ошибок; после пересборки в Chrome повторный клик открывает окно.

## Повторный регресс 2026-12-23
**Оценка: A (92/100).** Открытых `P0`/`P1` нет.

- Открытые `P2`: (1) блокировка прокрутки не работает с контейнером `#teleports`; (2) исправлено: меню уезжает за экран вместе с кнопкой; (3) `getComputedStyle` и пересчёты на каждом кадре (принято разработчиком); (4) скачок на величину отступа у верхней границы; (5) соседи внутри `#teleports` без `aria-hidden`.
- Открытые `P3`: двойной хук `closing` при переходе дольше `1000ms`; `animationend` дочернего элемента; фокус после повторного открытия (по коду); `window__control`; параметр `classes`; `initStyles()`; `event.keyCode`; `closest('body')` в Shadow DOM.
- Проверки: `212/212` `Window`, ESLint, `vue-tsc`; Chrome и iOS Simulator.
