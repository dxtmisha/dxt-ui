# Отчёт визуального и функционального тестирования: D1ActionSheet

## 1. Сводка выполнения

- **Компонент:** `D1ActionSheet` (`@dxtmisha/d1`)
- **Исходный код:** [`D1ActionSheet`](../../src/components/Ui/ActionSheet), [`ActionSheet`](../../../constructor/src/constructors/ActionSheet), [`DemoActionSheetPage.vue`](../../../demo/src/pages/components/DemoActionSheetPage.vue)
- **Целевой URL:** `http://localhost:3000/component-action-sheet`
- **Материалы (`materials/`):** `Отсутствуют`
- **Дата тестирования (UTC):** `2026-12-17T17:37:31Z`
- **Окружение:** `Headless Chrome 159 (CDP, 1920x1080, 1440x900, 1024x768, 768x1024, 375x812, 320x568), Headless Firefox (Puppeteer); safaridriver (таймаут создания сессии Safari) и Apple Xcode Simulator (CoreSimulatorService Connection refused в песочнице) недоступны`
- **Покрытие тест-кейсов:** `16 / 16` (`100%`)
- **Итог:** **16 ✅, 0 ⚠️, 0 ❌** (`✅` пройдено, `⚠️` предупреждение, `❌` ошибка) — все 16 визуальных, интерактивных (`rAF` анимация, быстрое прерывание `Rapid Open / Close`, свайп-жест `touchClose`, динамическое переключение `touchClose: true -> false`), граничных, адаптивных (6 разрешений), A11y и runtime-кейсов `D1ActionSheet` успешно пройдены в Chrome и Firefox без ошибок и предупреждений (`consoleErrors: []`, `vueWarnings: []`, `pageErrors: []`, `networkErrors: []`).

---

## 2. Матрица результатов

### 2.1 Визуальный рендеринг (`VIS`)

| ID | Сценарий | Статус | Наблюдаемый результат | Скриншот |
| :--- | :--- | :---: | :--- | :--- |
| `TC-VIS-001` | Базовый ActionSheet и scoped-слоты (`#title`, `#header`, `#default`, `#footer`) | ✅ | Chrome & Firefox: подтверждены `[data-touch="touch"]` на `.d1-window__body`, `.d1-actionSheet__touch`, `.d1-actionSheet__tab` (`aria-hidden="true"`), слоты `.d1-actionSheet__title`/`header`/`body`/`footer` и `open: true` (`640×900`). | ![TC-VIS-001](./screenshots/TC-VIS-001.png) |
| `TC-VIS-002` | Варианты ширины (`sm`, `md`, `lg`, `auto`) | ✅ | Chrome & Firefox: измеренные ширины `.d1-window__body`: `sm = 512px`, `md = 640px`, `lg = 768px`, `auto = 768px` (`sm < md < lg`). | ![TC-VIS-002](./screenshots/TC-VIS-002.png) |
| `TC-VIS-003` | Интеграция `D1Bars`, `D1Actions`, `barsAttrs` и `actionsAttrs` | ✅ | Chrome & Firefox: отрендерены `.d1-bars` и `.d1-actions`; в `Open Custom Attrs Sheet` подтверждены `.d1-bars--padding--lg`, `.d1-actions--align--center`, `.d1-actions--wrap`. | ![TC-VIS-003](./screenshots/TC-VIS-003.png) |
| `TC-VIS-004` | Боковая адаптация `windowAttrs.adaptive = "actionSheetRight"` | ✅ | Chrome & Firefox: класс `.d1-window--adaptive--actionSheetRight`, геометрия привязана к правому краю (`right: 1440 === innerWidth`). | ![TC-VIS-004](./screenshots/TC-VIS-004.png) |

### 2.2 Интерактивность и управление состоянием (`INT`)

| ID | Сценарий | Статус | Наблюдаемый результат | Скриншот |
| :--- | :--- | :---: | :--- | :--- |
| `TC-INT-001` | Режимы `touchClose: false`, `persistent`, `closeButton: false`, `disabled`, `autoClose` и `barsHide`/`actionsHide` | ✅ | Chrome & Firefox: `noTouchAbsent: true`, `stillOpenPersistent: true`, `hideCloseBarsButtons: 0`, `disabledOpened: false`, `hiddenBars: true`, `hiddenActions: true`. | ![TC-INT-001](./screenshots/TC-INT-001.png) |
| `TC-INT-002` | Программное управление `v-model:open`, `v-model:modelOpen` и `expose` (включая `getControl`) | ✅ | Chrome & Firefox: `v-model:open`, `v-model:modelOpen` и методы `toOpen()`, `toClose()`, `toggle()`, `setOpen(false)` корректно обновляют состояние (`getOpen(): true, hasControl(): true, hasWindowElement(): true`). | — |
| `TC-INT-003` | Все 8 событий (`update:open`, `update:modelOpen`, `window`, `actions`, `actionsLite`, `bars`, `barsLite`, `barsBack`) и `Payload` | ✅ | Chrome & Firefox: зафиксированы все 8 событий (`openEventsState: true`, `barsEventSeen: true`, `actionsEventSeen: true`, `barsBackEventSeen: true`) и JSON `Payload` (`{"type":"click","value":"confirm"}`). | — |
| `TC-INT-004` | Асинхронные хуки `beforeOpening` / `beforeClosing` | ✅ | Chrome & Firefox: Promise-хуки отрабатывают последовательно (`beforeOpening: allowed` -> открытие, `beforeClosing: allowed` -> закрытие). | — |
| `TC-INT-005` | `windowAttrs.inDom` и условный жизненный цикл `v-if` | ✅ | Chrome & Firefox: `In-DOM Persistent Sheet` остаётся в DOM со статусом `close` (`inDomStillPresent: true`), `Unmount` / `Mount` чисто размонтирует и восстанавливает компонент. | — |
| `TC-INT-006` | Плавность анимации открытия/закрытия (`rAF`), быстрое прерывание, свайп-закрытие и динамическое переключение `touchClose` | ✅ | Chrome (`30` кадров rAF, `collapsed: 0`) и Firefox (`60` кадров rAF, `collapsed: 0`): `Rapid Open / Close` завершается открытой шторкой; свайп вниз (`140px`) выставляет `--sys-touch-move-y: 140px` на `[data-touch="touch"]`, закрывает шторку и сбрасывает переменную (`""`); переключение `touchClose: true -> false` в открытом состоянии сбрасывает `--sys-touch-move-y` (`"50px" -> ""`) и удаляет `.d1-actionSheet__touch`/`.d1-actionSheet__tab`. | — |

### 2.3 Граничные случаи и устойчивость (`BND`)

| ID | Сценарий | Статус | Наблюдаемый результат | Скриншот |
| :--- | :--- | :---: | :--- | :--- |
| `TC-BND-001` | Длинный скроллируемый контент | ✅ | Chrome & Firefox: `modalHeight: 900 <= viewportHeight: 900`, контейнер прокручивается (`scrollHeight: 810 > clientHeight: 752`). | ![TC-BND-001](./screenshots/TC-BND-001.png) |
| `TC-BND-002` | Числовой `0` в `barsLabel` и `actionsList` | ✅ | Chrome & Firefox: заголовок `.d1-bars__label` отображает `"0"`, кнопки `.d1-actions` отображают `["0", "OK"]`. | ![TC-BND-002](./screenshots/TC-BND-002.png) |
| `TC-BND-003` | Пустые `barsLabel=""`/`actionsList=[]`, неразрывная строка, Unicode и XSS | ✅ | Chrome & Firefox: `xssImgs: 0`, Unicode и `<img src=x onerror=alert(1)>` отображаются как текст без горизонтального переполнения. | — |

### 2.4 Адаптивность и вьюпорты (`RSP`)

| ID | Сценарий | Статус | Наблюдаемый результат | Скриншот |
| :--- | :--- | :---: | :--- | :--- |
| `TC-RSP-001` | Адаптация `D1ActionSheet` на `1920×1080`, `1440×900`, `1024×768`, `768×1024`, `375×812`, `320×568` | ✅ | Chrome & Firefox: `scrollWidth === innerWidth` на всех 6 разрешениях; на `1920..768` ширина `640px`, на `375×812` и `320×568` — нижняя шторка на всю ширину (`bodyWidth: 375`/`320`, `bottom === innerHeight`). | ![TC-RSP-001](./screenshots/TC-RSP-001.png) |

### 2.5 Доступность (`A11Y`)

| ID | Сценарий | Статус | Наблюдаемый результат | Скриншот |
| :--- | :--- | :---: | :--- | :--- |
| `TC-A11Y-001` | Связь ARIA, `aria-hidden` на ручке свайпа, `Escape` и `disableFocusReturn` | ✅ | Chrome & Firefox: `aria-labelledby`/`aria-describedby` ведут к существующим элементам шапки, `.d1-actionSheet__tab` имеет `aria-hidden="true"`, `Escape` возвращает фокус на триггер, а `disableFocusReturn` отключает возврат. | — |

### 2.6 Консоль и стабильность runtime (`LOG`)

| ID | Сценарий | Статус | Наблюдаемый результат | Скриншот |
| :--- | :--- | :---: | :--- | :--- |
| `TC-LOG-001` | Контроль консоли браузера, Vue-предупреждений и сетевых запросов | ✅ | Chrome & Firefox: `consoleErrors: []`, `vueWarnings: []`, `pageErrors: []`, `networkErrors: []`. | — |

---

## 3. AI-аудит и рекомендации

1. **Исправлена гонка быстрого повторного открытия в `WindowOpen` (`packages/constructor/src/constructors/Window/WindowOpen.ts`):** Сценарий `Rapid Open / Close` (`toOpen() -> toClose() -> toOpen()`) выявил дефект: `toClose()` переводил статус в `close` при ещё активном `item.value = true` на время 48ms-таймера, из-за чего последующий `set(true)` не распознавал незавершённое закрытие. Добавлен флаг `closing`, отменяемый при повторном открытии в `clearAsync()` и `set()`.
2. **Динамическое отключение `touchClose` (`packages/constructor/src/constructors/ActionSheet/ActionSheetDesign.tsx`):** Подтверждено в живом браузере, что переключение `touchClose: true -> false` во время открытой шторки и активного сдвига очищает `--sys-touch-move-y` (`"50px" -> ""`) и удаляет обёртку свайпа `.d1-actionSheet__touch`.
3. **Улучшение демо-стенда (`DemoActionSheetPage.vue`):** Добавлен корневой класс `demo-action-sheet-page`, интерактивный переключатель `Dynamic Touch Close`, кнопка `Rapid Open / Close` и лента истории событий `eventHistory` для одновременной проверки всех 8 событий, включая синхронное `barsBack`.
