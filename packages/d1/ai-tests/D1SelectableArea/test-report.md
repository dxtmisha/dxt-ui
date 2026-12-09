# Отчёт о визуальном и функциональном тестировании: D1SelectableArea

## 1. Сводка тестирования

- **Компонент:** `D1SelectableArea` (`@dxtmisha/d1`)
- **Исходный код:** [`SelectableArea`](../../../constructor/src/constructors/SelectableArea), [`D1SelectableArea`](../../src/components/Ui/SelectableArea)
- **URL демо:** `http://localhost:3000/component-selectable-area`
- **Материалы:** Нет
- **Дата тестирования (UTC):** `2026-12-09T04:15:07Z`
- **Окружение:** `Headless Chrome (puppeteer / CDP, Desktop 1920x1080 / 1440x900, Tablet 1024x768 / 768x1024, Mobile 375x812 / 320x568)`
- **Покрытие тест-кейсов:** 9 / 9 (`100%`)
- **Итог:** **9 ✅, 0 ⚠️, 0 ❌** (`✅` пройдено, `⚠️` предупреждение, `❌` провалено) — `D1SelectableArea` стабильно работает во всех режимах выделения (`basic`, `v-model:selected`, `v-model:model-selected`, `active`, `disabled` с динамическим переключением, кастомный `<section>`, клавиатурный `role="listbox"`, множественные случайные лассо-перетаскивания, совместная работа с `D1DraggableWrapper`, включая многократную смену выделения после перетаскивания и повторные перетаскивания, и `expose`), безопасно обрабатывает спецсимволы в `data-value` и не вызывает переполнения или ошибок консоли. В ходе прогона выявлен и устранён CSS-дефект скрытого элемента `.d1-selectableArea__square`, вызывавшего горизонтальное переполнение при уменьшении вьюпорта после лассо-выделения.

---

## 2. Базовая матрица результатов

### 2.1 Визуальный рендеринг (`VIS`)

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| :--- | :--- | :---: | :--- | :--- |
| `TC-VIS-001` | Рендеринг 9 областей выделения, начальное состояние, `<section>` и `role="listbox"` | ✅ | `areaCount: 9`, `squareCount: 9`, `hasSectionArea: true`, `hasListboxArea: true`, `initialSelectedCount: 5`; подсветка выбранных карточек и разметка всех групп корректны. | ![TC-VIS-001](./screenshots/TC-VIS-001.png) |

### 2.2 Интерактивность и управление состоянием (`INT`)

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| :--- | :--- | :---: | :--- | :--- |
| `TC-INT-001` | Клик, `Shift+Click`, `Meta+Click`, `v-model`, `active`, `disabled`, лассо, `expose` и `mount/unmount` | ✅ | `basicAfterShiftRange: ["item-1".."item-4"]`, `basicAfterMetaToggle: +item-6`, `v-model` и `model-selected` синхронизируются; `activeSelected: ["item-1","item-3"]`; `disabledWhileLocked: ["item-1"]`, после разблокировки `["item-2"]`; `expose` (массив `1,3,5`, строка `item-2`, `reset`); лассо показало `.d1-selectableArea__square--show` (`350×76px`) и выделило `["item-6","item-7","item-8"]`; цикл `mount/unmount` (`9 → 8 → 9`) без утечек. | ![TC-INT-001](./screenshots/TC-INT-001.png) |
| `TC-INT-002` | 10 случайных лассо-перетаскиваний во всех направлениях и с `Meta` | ✅ | `10 / 10` случайных перетаскиваний (`R-D`, `L-D`, `L-U`, с `Meta` и без) точно совпали с пересечением прямоугольника лассо; `.d1-selectableArea__square--show` и блокировка `body` включались и снимались на каждом шаге; мобильный `375×812` без переполнения (`375/375`). | ![TC-INT-002](./screenshots/TC-INT-002.png) |
| `TC-INT-003` | Интеграция `D1SelectableArea` + `D1DraggableWrapper` (8 случайных циклов «лассо → групповое перетаскивание») | ✅ | `allClean: true`, `6 / 6` активных групповых перетаскиваний (`position: absolute`, `cursorOffset: 0px`, `nativeSelectionEmpty: true`, `selectionPreservedAfterDrop: true`, `draggableSelectedSynced: true`, `noLassoDuringCardDrag: true`, `allSixPreserved: true`, `noStuckActive: true`), мобильный `375×812` без переполнения (`375/375`). | ![TC-INT-003](./screenshots/TC-INT-003.png) |
| `TC-INT-004` | 10 раундов «перетаскивание → смена выделения (`Click`, `Shift+Click`, `Meta+Click`, лассо, дрожь 2px) → повторное перетаскивание» | ✅ | `passed: true`, `failures: []`; 10 из 10 смешанных раундов без залипания `dragSquare`/`--active`/`--return`/`body`-блокировки, `domVueOrderMatch: true`, `selectionSynced: true`, `selectionPreservedAfterDrop: true`, `nativeSelection: ""`. | ![TC-INT-004](./screenshots/TC-INT-004.png) |

### 2.3 Граничные случаи и крайние сценарии (`BND`)

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| :--- | :--- | :---: | :--- | :--- |
| `TC-BND-001` | Специальные `data-value` (`0`, кавычки, Unicode/Вьетнамский/Emoji, XSS, длинная строка) и пустая область | ✅ | Все 5 значений выбраны без `DOMException` (`hasZero/hasQuoted/hasUnicode/hasXssLiteral/hasLongValue: true`), `injectedImgs: 0`, `narrowOverflow: false`, пустая область (`Empty selectable area`, `0` элементов) рендерится корректно. | ![TC-BND-001](./screenshots/TC-BND-001.png) |

### 2.4 Адаптивность (`RSP`)

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| :--- | :--- | :---: | :--- | :--- |
| `TC-RSP-001` | Адаптивность на 6 вьюпортах (`1920×1080`, `1440×900`, `1024×768`, `768×1024`, `375×812`, `320×568`) после лассо | ✅ | Нулевое горизонтальное переполнение на всех 6 вьюпортах (`1920/1920`, `1440/1440`, `1024/1024`, `768/768`, `375/375`, `320/320`, `overflowingAreas: 0` для всех `9` областей). | ![TC-RSP-001](./screenshots/TC-RSP-001.png) |

### 2.5 Доступность (`A11Y`)

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| :--- | :--- | :---: | :--- | :--- |
| `TC-A11Y-001` | `aria-hidden` на лассо, `aria-label` на `<section>`, клавиатурный выбор (`Enter`, `Shift+Space`, `Escape`) | ✅ | `allSquaresHidden: true` (все 9 `.d1-selectableArea__square` с `aria-hidden="true"`), `sectionAriaLabel: "Custom section selectable area"`, `role="listbox"` (`aria-multiselectable="true"`, 4 `option` с `tabindex="0"`): `Enter` выделил `option-2`, `Shift+Space` расширил до `option-2..option-4`, `Escape` сбросил выделение. | — |

### 2.6 Логи и консоль (`LOG`)

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| :--- | :--- | :---: | :--- | :--- |
| `TC-LOG-001` | HTTP-статус, события `@selected`/`update:*` и чистота консоли/сети | ✅ | `ssrStatus: 200`, `consoleErrors: []`, `vueWarnings: []`, `pageErrors: []`, `networkErrors: []`, `dialogs: []`. | — |

---

## 3. AI-аудит и рекомендации

1. **Устранённый CSS-дефект скрытого лассо (`style.scss`):** При первичном прогоне после перетаскивания лассо на десктопе скрытый `.d1-selectableArea__square` (`visibility: hidden`) сохранял `left` и `width` последнего выделения, из-за чего при сужении окна (`768px`/`375px`/`320px`) возникало горизонтальное переполнение (`scrollWidth: 972px`). В `packages/constructor/src/constructors/SelectableArea/style.scss` добавлены `pointer-events: none` и отложенный сброс `top/left/width/height` в `0` сразу после завершения плавного исчезновения `opacity` — переполнение полностью устранено без потери fade-out анимации.
2. **Производительность и клавиатурная доступность:** `Set<string>` для сравнения/обновления выделения, коалесинг `requestAnimationFrame` в `SelectableAreaEvents` и полная клавиатурная поддержка (`Enter`/`Space`/`Shift+Space`/`Escape` с защитой от IME `isComposing`) обеспечивают стабильный UX и A11Y.
3. **Чистота жизненного цикла:** Отписка слушателей окна, отмена `rAF` и сброс блокировки выделения `body` в `onUnmounted` подтверждены циклом `mount/unmount` без консольных ошибок и предупреждений Vue.
4. **Устранённые дефекты совместимости `SelectableArea` + `DraggableWrapper`:**
   - В `DraggableWrapper/style.scss` усилено `position: absolute !important;` на `&__item--active`, чтобы `.d1-selectableArea__item { position: relative; }` не перебивал абсолютное позиционирование перетаскиваемой карточки (смещение `cursorOffset` снижено до `0px`).
   - В `SelectableAreaEvents.ts` и `DraggableWrapperEvents.ts` добавлена очистка нативного выделения текста (`window.getSelection()?.removeAllRanges()`) и `preventDefault()` на `mousedown` мыши.
   - В `DraggableWrapperEvents.ts` добавлено одноразовое подавление пост-драг синтетического `click`, сохраняющее множественное выделение после завершения перетаскивания.
