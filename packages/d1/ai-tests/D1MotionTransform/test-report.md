# Отчёт о визуальном и функциональном тестировании: D1MotionTransform

## 1. Сводка тестирования

- **Компонент:** `D1MotionTransform` (`@dxtmisha/d1`)
- **Исходный код:** [`D1MotionTransform`](../../src/components/Ui/MotionTransform) ([`MotionTransform`](../../../constructor/src/constructors/MotionTransform), [`DemoMotionTransformPage.vue`](../../../demo/src/pages/components/DemoMotionTransformPage.vue))
- **Демо / Целевой URL:** `http://localhost:3000/component-motion-transform`
- **Материалы:** `Отсутствуют`
- **Дата тестирования (UTC):** `2026-12-16T07:29:40Z`
- **Окружение:** `Headless Chrome 159 (CDP/Puppeteer, Desktop 1920×1080 / 1440×900, Laptop 1024×768, Tablet 768×1024, Mobile 375×812 / 320×568), Firefox Headless (Gecko via Puppeteer, Desktop 1440×900, Mobile 375×812), Mobile Safari (WebKit via Apple Xcode Simulator iPhone 18 Pro iOS 27.2)`
- **Покрытие тест-кейсов:** `19 / 19` (`100%`)
- **Итог:** **19 ✅, 0 ⚠️, 0 ❌** (`✅` пройдено) — все 19 сценариев (включая `v-model:open` и `v-model:model-open` в `TC-INT-005`, покадровую непрерывность `rAF`, мобильный `teleport` + `scrim`, Firefox Gecko, клавиатуру `Enter`/`Space`/`Escape`, ARIA, все 6 брейкпоинтов `adaptive` и реальный iPhone 18 Pro в Mobile Safari) пройдены полностью при `0` ошибках в консоли.

---

## 2. Базовая матрица

### 2.1 Визуал и дизайн-система (`VIS`)

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| :--- | :--- | :---: | :--- | :--- |
| `TC-VIS-001` | Базовый рендеринг и начальное состояние `:open="true"` | ✅ | Chrome (`1440×900`, `ssrStatus: 200`, `scrollWidth: 1440 <= 1440`) и Firefox (`1440×900`, `overflowX: false`): первый экземпляр закрыт (`data-open="none"`, без тела), второй с `:open="true"` открыт (`data-open="open"`, тело в DOM). | ![TC-VIS-001](./screenshots/TC-VIS-001.png) ![TC-VIS-001-firefox](./screenshots/TC-VIS-001-firefox.png) |
| `TC-VIS-002` | Варианты позиции заголовка (`animationHeadPosition`) и режим `section` | ✅ | Классы `--animationHeadPosition--top`, `--animationHeadPosition--toBottom` и `--section` применены; оба режима открываются (`topOpen: "open"`, `toBottomOpen: "open"`), в `section` заголовок остаётся видимым (`visibility: "visible"`, `opacity: "1"`). | ![TC-VIS-002](./screenshots/TC-VIS-002.png) |
| `TC-VIS-003` | Адаптивные макеты (`planeAlways`, `planeSm`, `planeMd`, `planeLg`, `planeXl`, `plane2xl`) | ✅ | На `1440×900` модификаторы `planeAlways`, `planeSm`, `planeMd`, `planeLg`, `planeXl` дают `--sys-type-body: "--ANIMATION--"`, а `plane2xl` (`>= 1536px`) остаётся в `--WINDOW--`. | ![TC-VIS-003](./screenshots/TC-VIS-003.png) |
| `TC-VIS-004` | Кастомный тег (`tagBody="article"`), `in-dom` и тёмная тема | ✅ | Первый `in-dom` экземпляр рендерит `<SECTION>`, второй (`tag-body="article"`) — `<ARTICLE>`; при эмуляции `prefers-color-scheme: dark` разметка и текст остаются читаемыми. | ![TC-VIS-004](./screenshots/TC-VIS-004.png) |

### 2.2 Интерактивность и управление состоянием (`INT`)

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| :--- | :--- | :---: | :--- | :--- |
| `TC-INT-001` | Переключение состояния по клику на заголовок (`clickOpen: true`) и закрытие | ✅ | Chrome и Firefox: клик по заголовку переводит `data-open="open"`, `data-show="none"`, `aria-expanded="true"`, рендерит `<D1Input>` с иконкой поиска; `Escape` возвращает `data-open="none"`, `aria-expanded="false"`. | ![TC-INT-001](./screenshots/TC-INT-001.png) |
| `TC-INT-002` | Отключённый клик по заголовку (`clickOpen: false`) | ✅ | Клик по заголовку игнорируется (`afterHeadClick: "none"`), кнопка `Open Externally` открывает панель (`open: "open"`, метка сменилась на `Close Externally`). | ![TC-INT-002](./screenshots/TC-INT-002.png) |
| `TC-INT-003` | Автозакрытие при внешнем клике (`autoClose: true` против `autoClose: false`) | ✅ | При `autoClose: true` внешний клик закрывает панель (`"open" -> "none"`); при `autoClose: false` панель остаётся открытой (`"open"`) до нажатия кнопки `Close` (`classes.close` -> `"none"`). | — |
| `TC-INT-004` | Зоны игнорирования (`ignoreSelector`, `ignore`) и слотовые классы (`classes.click`, `classes.none`, `classes.noneGlobal`, `classes.close`) | ✅ | Все 7 проверок прошли (`true`): `.demo-ignore-click`, `#demo-ignore-id-zone`, `#demo-ignore-ref-zone` и `classes.noneGlobal` сохраняют открытое состояние; `classes.none` блокирует открытие; `classes.click` открывает и `classes.close` закрывает панель. | — |
| `TC-INT-005` | Программное управление через `defineExpose` и двусторонняя привязка (`v-model:open`, `v-model:model-open`) | ✅ | `v-model:open` (`vModelOpenOn: true`, `vModelOpenOff: true`), `v-model:model-open` (`vModelModelOpenOn: true`, `vModelModelOpenOff: true`) и все методы `defineExpose` (`toOpen`, `toClose`, `setOpen(true/false)`, `toggle`, `getOpen`, `isShow`) работают согласованно (`isOpen` / `isShow` обновляются корректно). | — |
| `TC-INT-006` | Режим `animationShow: false` и события (`@update:open`, `@update:model-open`, `@transform`, `@transform-lite`) | ✅ | `animationShow: false` переключает состояние мгновенно (`instantOpenImmediate: true`, `instantCloseImmediate: true`); события эмитятся при открытии и закрытии (`update:modelOpen: true/false`). | — |
| `TC-INT-007` | Жизненный цикл условного монтирования (`v-if`) и очистка слушателей | ✅ | Размонтирование прямо в середине анимации (`100ms`) и повторное монтирование выполняются без ошибок (`beforeCount: 3`, `unmountedCount: 2`, `remountedCount: 3`, `consoleErrors: []`). | — |
| `TC-INT-008` | Покадровая плавность анимации (`requestAnimationFrame`) и мобильный режим `teleport` | ✅ | На `375×812` в Chrome (`41` кадр открытия + `41` кадр закрытия) и Firefox: `--sys-type-body: "--WINDOW--"`, `openHadShowPhase: true`, `0` кадров с нулевой шириной (`openHadZeroWidthFrame: false`, `closeHadZeroWidthFrame: false`), при открытии активируются `data-teleport="teleport"` и `.d1-motionTransform__scrim`, после стабилизации `data-show="none"` и inline-переменные `--d1-motionTransform-sys-top`/`scale` полностью очищены; после закрытия `data-teleport="none"` и `hasScrim: false`. | ![TC-INT-008](./screenshots/TC-INT-008.png) |

### 2.3 Границы и крайние случаи (`BND`)

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| :--- | :--- | :---: | :--- | :--- |
| `TC-BND-001` | Быстрые повторные переключения и устойчивость `requestAnimationFrame` | ✅ | 5 быстрых нажатий `toggle()` с шагом `45ms` (`56` кадров `rAF`): `0` кадров с нулевой шириной (`zeroWidthRapidFrames: 0`), финальное состояние согласовано (`data-open="open"`, `data-show="none"`, `aria-expanded="true"`, `isOpen: true, isShow: true`, `remainingInlineHeight: ""`, `remainingInlineScale: ""`). | — |
| `TC-BND-002` | Первичное `:open="true"` при SSR/гидратации и сохранение DOM в режиме `in-dom` | ✅ | `initialOpenRendered: true`, `inDomPreservedWhenClosed: true`, без предупреждений гидратации (`vueWarnings: []`). | — |
| `TC-BND-003` | Пустые/нулевые значения (`""`, `0`), Unicode, XSS, неразрывная строка и узкий контейнер (`240px`) | ✅ | `zeroHeadText: "0"`, `zeroBodyText: "0"`, `hasUnicode: true`, `hasEscapedPayloadText: true`, `badImgs: 0`, `dialogs: []`, внутри `.demo-motion-transform-page__narrow` (`scrollWidth: 238`, `clientWidth: 238`, `overflowsBox: false`). | ![TC-BND-003](./screenshots/TC-BND-003.png) |

### 2.4 Адаптивность и вьюпорты (`RSP`)

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| :--- | :--- | :---: | :--- | :--- |
| `TC-RSP-001` | Адаптивность на десктопе (`1920×1080`, `1440×900`, `1024×768`) и планшете (`768×1024`) | ✅ | `overflowX: false` на всех 4 разрешениях (`1920/1920`, `1440/1440`, `1024/1024`, `768/768`); брейкпоинты `--sys-type-body` переключаются строго по порогам (`1920px`: все `--ANIMATION--`; `1440px`: `plane2xl="--WINDOW--"`; `1024px`: `planeXl/2xl="--WINDOW--"`; `768px`: `planeLg/Xl/2xl="--WINDOW--"`). | ![TC-RSP-001](./screenshots/TC-RSP-001.png) |
| `TC-RSP-002` | Адаптивность на мобильных вьюпортах (`375×812`, `320×568`) и Xcode Simulator (Mobile Safari) | ✅ | Chrome (`375/375`, `320/320`) и Firefox (`375/375`): `overflowX: false`, `planeAlways="--ANIMATION--"`, `planeSm..2xl="--WINDOW--"`. В реальном Mobile Safari (iPhone 18 Pro) после добавления `adaptive="planeAlways"` на демо-блок `:open="true"` страница корректно рендерится и прокручивается без перекрытия. | ![TC-RSP-002](./screenshots/TC-RSP-002.png) ![TC-RSP-002-safari](./screenshots/TC-RSP-002-safari.png) |

### 2.5 Доступность (`A11Y`)

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| :--- | :--- | :---: | :--- | :--- |
| `TC-A11Y-001` | Клавиатурное управление (`Tab`, `Enter`, `Space`, `Escape`), `:focus-visible` и ARIA-атрибуты | ✅ | `tabindex="0"`, `role="button"`, `aria-controls="ui-10053-body"`, `aria-expanded="false" -> "true"`; `Enter` и `Space` открывают панель; `body` получает `role="region"`, `aria-labelledby="demo-mt-aria-label"`, `aria-describedby="demo-mt-aria-desc"`; `Escape` закрывает панель и возвращает фокус на заголовок (`focusReturnedToHead: true`). | — |

### 2.6 Логи и консоль (`LOG`)

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| :--- | :--- | :---: | :--- | :--- |
| `TC-LOG-001` | Чистота консоли, отсутствие `[Vue warn]` и ошибок сети | ✅ | Chrome и Firefox: `consoleErrors: []`, `vueWarnings: []`, `pageErrors: []`, `networkErrors: []`, `dialogs: []`. | — |

---

## 3. AI-аудит и рекомендации

1. **Контракт `v-model:model-open` (исправлено):** В `MotionTransformState` добавлен `getOpenProp()` (`Boolean(this.props.open || this.props.modelOpen)`), синхронизирующий как начальное состояние, так и реактивные изменения обоих пропов по эталону `Accordion`/`ModalAbstract`.
2. **Изоляция демо-стенда на реальном мобильном экране (исправлено):** На демо-экземпляр `:open="true"` в `DemoMotionTransformPage.vue` добавлено `adaptive="planeAlways"`, что устранило блокировку экрана на мобильном Safari (`TC-RSP-002-safari.png`).
3. **Плавность анимации и кросс-браузерность:** Покадровый замер (`41` кадр на открытие/закрытие в мобильном `--WINDOW--` режиме и `56` кадров при быстром ping-pong `toggle()` с шагом `45ms`) подтвердил отсутствие схлопывания ширины (`0` кадров с `w === 0`), полную очистку временных CSS-переменных `--d1-motionTransform-sys-*` после `reset()` и идентичное поведение в Blink (Chrome 159), Gecko (Firefox) и WebKit (Mobile Safari).
