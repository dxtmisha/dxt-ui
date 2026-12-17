# Отчёт визуального и функционального тестирования: D1Dialog

## 1. Сводка выполнения

- **Компонент:** `D1Dialog` (`@dxtmisha/d1`)
- **Исходный код:** [`D1Dialog`](../../src/components/Ui/Dialog), [`Dialog`](../../../constructor/src/constructors/Dialog), [`DemoDialogPage.vue`](../../../demo/src/pages/components/DemoDialogPage.vue)
- **Целевой URL:** `http://localhost:3000/component-dialog`
- **Материалы (`materials/`):** `Отсутствуют`
- **Дата тестирования (UTC):** `2026-12-17T17:47:23Z`
- **Окружение:** `Headless Chrome 159 (CDP, 1920x1080, 1440x900, 1024x768, 768x1024, 375x812, 320x568), Headless Firefox (Puppeteer); safaridriver (таймаут создания сессии Safari) и Apple Xcode Simulator (CoreSimulatorService Connection refused в песочнице) недоступны`
- **Покрытие тест-кейсов:** `17 / 17` (`100%`)
- **Итог:** **17 ✅, 0 ⚠️, 0 ❌** (`✅` пройдено, `⚠️` предупреждение, `❌` ошибка) — все 17 сценариев (включая проброс `imageAttrs` для всех 7 токенов `imagePosition`, `labelId`/`descriptionId` -> `aria-labelledby`/`aria-describedby`, тёмную тему `.d1-dark`, `rAF`-анимацию, быстрое прерывание `Rapid Open / Close`, все 10 событий, 6 разрешений и чистоту консоли/Vue) успешно пройдены в Chrome и Firefox.

---

## 2. Матрица результатов

### 2.1 Визуальный рендеринг (`VIS`)

| ID | Сценарий | Статус | Наблюдаемый результат | Скриншот |
| :--- | :--- | :---: | :--- | :--- |
| `TC-VIS-001` | Базовый диалог (заголовок, описание, кнопки `Close` и `Proceed`) | ✅ | Chrome & Firefox: при старте `initCount: 0`, `Confirm Action` открывается по центру (`width: 384px`) с кнопками `["Close", "Proceed"]`. | ![TC-VIS-001](./screenshots/TC-VIS-001.png) |
| `TC-VIS-002` | Состояния `success`, `error`, `icon` + `iconAttrs` и `iconSuccess` | ✅ | Chrome & Firefox: модификаторы `.d1-dialog--success` / `.d1-dialog--error` и иконка `.d1-dialog__icon` (включая `iconSuccess="verified"`) рендерятся корректно. | ![TC-VIS-002](./screenshots/TC-VIS-002.png) |
| `TC-VIS-003` | Заголовочное изображение и все 7 токенов `imagePosition` (`top`, `left`, `adaptiveSm`..`adaptive2xl`) | ✅ | Chrome & Firefox: все 7 токенов `.d1-dialog--imagePosition--*` и `:image-attrs="{ alt }"` пробрасываются в `D1Window` / `D1Image`. | ![TC-VIS-003](./screenshots/TC-VIS-003.png) |
| `TC-VIS-004` | Все варианты ширины (`width`: `sm`, `md`, `lg`, `auto`) | ✅ | Chrome & Firefox: ширины `.d1-window__body`: `sm = 384px`, `md = 512px`, `lg = 640px`, `auto = 768px` (`sm < md < lg`). | ![TC-VIS-004](./screenshots/TC-VIS-004.png) |
| `TC-VIS-005` | Отображение в тёмной теме (`Dark Mode`) | ✅ | Chrome & Firefox: при `.d1-dark` фон диалога переключается со светлого `rgb(255, 255, 255)` на тёмный `rgb(51, 65, 85)` с высоким контрастом текста и кнопок. | ![TC-VIS-005](./screenshots/TC-VIS-005.png) |

### 2.2 Интерактивность и управление состоянием (`INT`)

| ID | Сценарий | Статус | Наблюдаемый результат | Скриншот |
| :--- | :--- | :---: | :--- | :--- |
| `TC-INT-001` | Режим `clickOkAndClose=false` (остаётся открытым при клике на OK) | ✅ | Chrome & Firefox: клик `Confirm (Stays Open)` оставляет диалог открытым, `Close` закрывает окно. | ![TC-INT-001](./screenshots/TC-INT-001.png) |
| `TC-INT-002` | Программное открытие и закрытие через `v-model:open` и `v-model:modelOpen` | ✅ | Chrome & Firefox: обе привязки синхронно открывают и закрывают диалоги. | — |
| `TC-INT-003` | Программный API `expose` (`toOpen`, `toClose`, `toggle`, `setOpen`, `Rapid Open / Close`, геттеры) | ✅ | Chrome (`122` кадра rAF, `collapsed: 0`) и Firefox (`228` кадров rAF, `collapsed: 0`): все методы `expose`, `Rapid Open / Close` и геттеры (`getOpen(): true, hasControl: true, hasWindowElement: true`) работают без схлопывания. | ![TC-INT-003](./screenshots/TC-INT-003.png) |
| `TC-INT-004` | Конфигурации кнопок (`buttonOk`/`buttonClose`, `null`, `textOk`/`textClose`, `actions*`) | ✅ | Chrome & Firefox: `Button Objects`, скрытие при `null` (`0` кнопок), `textOk`/`textClose`, `Actions Config` и `actionsHide=true` работают по контракту. | — |
| `TC-INT-005` | Ограничения и режимы окна (`disabled`, `persistent`, `closeOnEsc=false`, `autoClose`, `fullscreen`) | ✅ | Chrome & Firefox: `Disabled Trigger` блокирует открытие; `Persistent` и `closeOnEsc=false` блокируют `Escape`; `autoClose` и `Fullscreen` (`1440×900`) работают. | — |

### 2.3 Границы и крайние случаи (`BND`)

| ID | Сценарий | Статус | Наблюдаемый результат | Скриншот |
| :--- | :--- | :---: | :--- | :--- |
| `TC-BND-001` | Все 7 слотов (`#control`, `#title`, `#label`, `#description`, `#header`, `#default`, `#footer`) и scoped-привязки | ✅ | Chrome & Firefox: триггер показывает `"All Slots Open"`, все 7 слотов, Unicode и `Footer Close` работают без искажений. | ![TC-BND-001](./screenshots/TC-BND-001.png) |
| `TC-BND-002` | Граничные значения (`0`, `""`, `"   "`, длинная неразрывная строка, Unicode, XSS) | ✅ | Chrome & Firefox: числовой `0` рендерится в заголовке и описании; длинный токен переносится без переполнения; XSS экранируется (`badImgs: 0`). | ![TC-BND-002](./screenshots/TC-BND-002.png) |
| `TC-BND-003` | Режим `inDom=true` и жизненный цикл `v-if` (mount/unmount) | ✅ | Chrome & Firefox: при `inDom=true` узел остаётся в DOM со статусом `close`; `Unmount`/`Mount Dialog` работают чисто. | — |

### 2.4 Адаптивность и вьюпорты (`RSP`)

| ID | Сценарий | Статус | Наблюдаемый результат | Скриншот |
| :--- | :--- | :---: | :--- | :--- |
| `TC-RSP-001` | Адаптивность на `1920×1080`, `1440×900`, `1024×768`, `768×1024`, `375×812`, `320×568` | ✅ | Chrome & Firefox: `scrollWidth === innerWidth` на всех 6 разрешениях (`bodyWidth`: `384px` на `1920..768`, `351px` на `375`, `296px` на `320`). | ![TC-RSP-001](./screenshots/TC-RSP-001.png) |

### 2.5 Доступность (`A11Y`)

| ID | Сценарий | Статус | Наблюдаемый результат | Скриншот |
| :--- | :--- | :---: | :--- | :--- |
| `TC-A11Y-001` | WAI-ARIA атрибуты диалога (`labelId`, `descriptionId`) и закрытие по `Escape` | ✅ | Chrome & Firefox: `role="dialog"`, `aria-modal="true"`, `aria-labelledby="demo-dialog-a11y-label"` и `aria-describedby="demo-dialog-a11y-desc"` совпадают с DOM-элементами. | — |
| `TC-A11Y-002` | Управление фокусом и флаг `disableFocusReturn` | ✅ | Chrome & Firefox: `Escape` возвращает фокус на `Open Dialog` (`focusReturned: true`), а `disableFocusReturn` отключает возврат (`focusSkipped: true`). | — |

### 2.6 Консоль и стабильность runtime (`LOG`)

| ID | Сценарий | Статус | Наблюдаемый результат | Скриншот |
| :--- | :--- | :---: | :--- | :--- |
| `TC-LOG-001` | Все 10 событий (`ok`, `close`, `update:*`, `window`, `bars*`, `actions*`) и чистота консоли | ✅ | Chrome & Firefox: зафиксированы все 10 событий (`eventsSeen: true`), `consoleErrors: []`, `vueWarnings: []`, `pageErrors: []`, `networkErrors: []`. | — |

---

## 3. AI-аудит и рекомендации

1. **Кроссбраузерная проверка быстрого прерывания (`WindowOpen.ts`):** Сценарий `Rapid Open / Close` (`toOpen() -> toClose() -> toOpen()`) и `rAF`-профиль (`122` кадра Chrome / `228` кадров Firefox, `collapsed: 0`) подтвердили отсутствие схлопываний и гонок статуса `closing`.
2. **Улучшение демо-стенда и Storybook:** В `DemoDialogPage.vue` добавлены кнопка `Rapid Open / Close` и расширенный журнал `eventHistory` (`slice(-29)`), а в `wikiDescriptionsDialog.ts` добавлена Tier-2 история `DialogTestAriaAndEdgeCases` (`labelId`, `descriptionId`, `bars*`, `actions*`, `textOk`/`textClose`, числовой `0`), успешно прошедшая `test-storybook` (`6/6`).
