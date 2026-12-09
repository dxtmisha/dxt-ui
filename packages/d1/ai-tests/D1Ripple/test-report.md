# Отчёт о визуальном и функциональном тестировании: D1Ripple

## 1. Сводка тестирования

- **Компонент:** `D1Ripple` (`@dxtmisha/d1`)
- **Исходный код:** [`D1Ripple`](../../src/components/Ui/Ripple) ([`Ripple`](../../../constructor/src/constructors/Ripple))
- **Демо / Целевой URL:** `http://localhost:3001/component-ripple`
- **Материалы:** `Нет`
- **Дата тестирования (UTC):** `2026-12-09T02:46:38Z`
- **Окружение:** `Headless Chrome (Puppeteer / CDP, Desktop 1440x900, Tablet 768x1024, Mobile 375x812 / 320x568)`
- **Покрытие тест-кейсов:** 13 / 13 (`100%`)
- **Итог:** **13 ✅, 0 ⚠️, 0 ❌** (`✅` пройдено, `⚠️` предупреждение, `❌` ошибка) — `D1Ripple` прошёл все визуальные, интерактивные (включая покадровую проверку `requestAnimationFrame` при быстрой серии волн), граничные (включая блокировку создания волн в скрытом предке `display: none`), адаптивные, A11y и runtime-проверки со статусом SSR `200`, `overflowX: false` на всех вьюпортах и при `0` ошибках консоли.

---

## 2. Базовая матрица

### 2.1 Визуальный рендеринг (`VIS`)

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| :--- | :--- | :---: | :--- | :--- |
| `TC-VIS-001` | Базовый рендеринг и наследование `border-radius` (`rounded`, `pill`, `circle`) | ✅ | Карточки `Rounded` (`16px`), `Pill Shape` (`128px`) и `Circle` (`50%`) точно наследуют скругления (`rippleBorderRadius === boxBorderRadius`), `position: absolute`, `overflow: hidden`. | ![TC-VIS-001](./screenshots/TC-VIS-001.png) |
| `TC-VIS-002` | Наследование палитр (`d1-palette--*`) и интеграция с `D1Button` | ✅ | `Red Surface` (`rgb(220, 38, 38)`) и `Blue Surface` (`rgb(37, 99, 235)`) отображают корректные цвета палитр; активная `Button with Ripple` содержит `.d1-ripple`, отключённая `Disabled Button (No Ripple)` — без `.d1-ripple`. | ![TC-VIS-002](./screenshots/TC-VIS-002.png) |

### 2.2 Интерактивность и управление состоянием (`INT`)

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| :--- | :--- | :---: | :--- | :--- |
| `TC-INT-001` | Запуск волны по `pointerdown` и последующая очистка DOM | ✅ | Клик по `Basic Usage` создаёт `.d1-ripple__item` (`--d1-ripple-sys-x: 75px`, `--d1-ripple-sys-y: 45px`, `createdCount: 1`) и полностью удаляет его после завершения анимации (`afterCleanupCount: 0`). | ![TC-INT-001](./screenshots/TC-INT-001.png) |
| `TC-INT-002` | Блокировка интерактивного и программного запуска при `disabled` | ✅ | При `Disabled State: true` ни `pointerdown`, ни `Try Programmatic addCenter()` (`Programmatic Attempts: 1`) не добавляют `.d1-ripple__item` (`waveCountWhileDisabled: 0`). | — |
| `TC-INT-003` | Программное управление через `expose` (`addCenter`, `add`) | ✅ | `add(24, 24)` выставляет `24px / 24px` (`Last Action: add({ x: 24, y: 24 })`), `addCenter()` точно центрирует волну (`639px / 95px === offsetWidth/2, offsetHeight/2`). | ![TC-INT-003](./screenshots/TC-INT-003.png) |
| `TC-INT-004` | Покадровая плавность анимации (`requestAnimationFrame`) и быстрое прерывание/серия волн | ✅ | Зафиксировано `104` кадра rAF при быстрой серии `Burst` + `add(24, 24)` + `Burst` (`60ms` интервалы): `maxWaves: 7`, `sawEndClass: true`, `collapsedFrames: 0`, после стабилизации все временные узлы удалены (`settledWaveCount: 0`). | — |

### 2.3 Граничные случаи (`BND`)

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| :--- | :--- | :---: | :--- | :--- |
| `TC-BND-001` | Граничные координаты (`(0, 0)`, `(-20, -20)`, `(999, 999)`, `undefined`) и серия волн (`burst`) | ✅ | Все граничные значения (`0px`, `-20px`, `999px`, `undefined` → центр `639px / 95px`, `Burst` → `7` волн) отработали без переполнения (`overflowsBox: false`). | — |
| `TC-BND-002` | Скрытый контейнер (`display: none`) при программном вызове | ✅ | После исправления `RippleItem.isVisible()` (`checkVisibility()` + фолбэк по `parentElement`) вызов `Trigger Hidden Ripple (display: none)` безопасно игнорируется (`hiddenWaveCount: 0`), утечка DOM-узлов в скрытом предке полностью устранена. | — |
| `TC-BND-003` | Узкий контейнер (`max-width: 240px`) | ✅ | Контейнер `Narrow 240px Ripple Target` сохраняет границы `scrollWidth: 238 === clientWidth: 238` (`overflowsBox: false`, `waveCreated: true`). | ![TC-BND-003](./screenshots/TC-BND-003.png) |

### 2.4 Адаптивность (`RSP`)

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| :--- | :--- | :---: | :--- | :--- |
| `TC-RSP-001` | Планшетный вьюпорт (`768×1024`) | ✅ | На `768×1024` горизонтальное переполнение отсутствует: `innerWidth: 768`, `scrollWidth: 768`, `overflowX: false`. | ![TC-RSP-001](./screenshots/TC-RSP-001.png) |
| `TC-RSP-002` | Мобильные вьюпорты (`375×812` и `320×568`) | ✅ | На `375×812` (`scrollWidth: 375 === 375`, `overflowX: false`) и `320×568` (`scrollWidth: 320 === 320`, `overflowX: false`) карточки и кнопки корректно переносятся. | ![TC-RSP-002](./screenshots/TC-RSP-002.png) |

### 2.5 Доступность (`A11Y`)

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| :--- | :--- | :---: | :--- | :--- |
| `TC-A11Y-001` | Декоративное скрытие (`aria-hidden="true"`) и клавиатурная активация кнопки-носителя | ✅ | Все `24` элемента `.d1-ripple` имеют `aria-hidden="true"` (`allHidden: true`); кнопка-носитель активируется клавишами `Enter` и `Space` (`Accessible Activations: 2`). | — |

### 2.6 Консоль и рантайм (`LOG`)

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| :--- | :--- | :---: | :--- | :--- |
| `TC-LOG-001` | Условное монтирование `v-if` и чистота консоли | ✅ | SSR отвечает HTTP `200`; цикл размонтирования и повторного монтирования (`beforeLen: 24` → `unmountedLen: 23` → `remountedLen: 24`, `waveWorksAfterRemount: true`) проходит чисто; `consoleErrors: []`, `vueWarnings: []`, `pageErrors: []`, `networkErrors: []`, `dialogs: []`. | — |

---

## 3. AI-аудит и рекомендации

1. **Защита от утечки DOM-узлов в скрытых предках (`TC-BND-002`):** Переход на нативный `element.checkVisibility()` с фолбэком обхода `parentElement` в `RippleItem.isVisible()` гарантирует, что программные вызовы `add()` / `addCenter()` внутри скрытых контейнеров (`v-show="false"`, `display: none`) не создают «вечные» DOM-элементы `.d1-ripple__item` (`hiddenWaveCount: 0`).
2. **Контрастность и наследование палитр (`TC-VIS-002`):** Применение `d1-palette d1-palette--red` / `d1-palette--blue` и `ui.paletteBackground(#{var(--d1-sys-palette-primary)})` в `DemoRipplePage.vue` подтвердило корректное визуальное разделение поверхностей (`rgb(220, 38, 38)` и `rgb(37, 99, 235)`) и наследование `--sys-color`.
3. **Плавность анимаций и чистота рантайма:** Покадровый замер (`104` кадра rAF при серии быстрых волн `maxWaves: 7`) подтвердил `collapsedFrames: 0` и `settledWaveCount: 0`, а также `0` ошибок консоли и `overflowX: false` на всех разрешениях (`1440×900`, `768×1024`, `375×812`, `320×568`).
