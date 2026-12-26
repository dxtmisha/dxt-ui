# Отчёт о визуальном и функциональном тестировании: `ScrollSticky` (`D1ScrollSticky`)

## 1. Итоговая сводка

- **Целевой компонент:** `D1ScrollSticky` (`@dxtmisha/d1/D1ScrollSticky`), конструктор [`@dxtmisha/constructor/ScrollSticky`](../../../src/constructors/ScrollSticky)
- **URL тестирования:** `http://localhost:3000/component-scroll-sticky` (`packages/demo/src/pages/components/DemoScrollStickyPage.vue`)
- **Дата и время запуска:** 2026-12-25 00:01 (+07:00) (регресс после переделки демо)
- **Среда:** macOS, встроенный Chromium-браузер, вьюпорты `1440x900`, `768x1024`, `375x812`, `320x568`
- **Покрытие:** **12 / 12** запланированных сценариев выполнены (**12 ✅ / 0 ⚠️ / 0 ❌**)
- **Вердикт:** **PASS** — визуальных, функциональных, адаптивных, доступностных и runtime-дефектов не обнаружено.
- **Примечание по среде:** Проверка в iOS Simulator не выполнялась.

---

## 2. Матрица результатов

### VIS — Визуальный рендеринг и соответствие дизайну

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | :---: | --- | --- |
| `TC-VIS-001` | Начальный рендер страницы и всех секций | ✅ | Высокая таблица (`1200px`, `8×18`, `520×1014`) и все 5 секций `.d1-group` отрисованы на `1440x900` без наложений и обрезаний. | ![TC-VIS-001](./screenshots/TC-VIS-001-desktop-1440x900.png) |
| `TC-VIS-002` | Липкий горизонтальный скролл при прокрутке | ✅ | При прокрутке к середине таблицы (`R9 · C1`) `.d1-scrollSticky__scroll` (`486×16`) прилипает к нижнему краю экрана (`y=884`). | ![TC-VIS-002](./screenshots/TC-VIS-002-sticky-scrolled.png) |
| `TC-VIS-003` | Кастомные слоты (`#context` и `#scroll`) | ✅ | `8` колонок (`Custom Slot Col 1`–`8`, ячейка `164×44`) и `[data-testid="demo-ss-custom-scroll"]` отрисованы чисто. | ![TC-VIS-003](./screenshots/TC-VIS-003-custom-slots.png) |

### INT — Функциональное поведение и переходы состояний

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | :---: | --- | --- |
| `TC-INT-001` | Горизонтальная прокрутка, ширина `1200px ↔ 1800px` и синхронизация `scrollLeft` | ✅ | `Scroll Middle (300)` → `contextScrollLeft: 300, stickyScrollLeft: 300`; `Scroll End` → `868 / 868`; `Scroll Left (0)` → `0 / 0`; `Toggle Width` → `1800px` (`12×18`). | — |
| `TC-INT-002` | Переключение видимости (`Hide / Show Sticky Scrollbar`) | ✅ | `Hide` удалил `.d1-scrollSticky__scroll` (`1→0`), `Show` восстановил (`0→1`), последующий `Scroll Middle (300)` снова синхронизировал `300 / 300`. | — |
| `TC-INT-003` | Жизненный цикл и `v-if` (`Unmount / Mount`) | ✅ | `Unmount` удалил экземпляр (`Mounted: false`), `Mount` восстановил (`Mounted: true`). | — |

### BND — Граничные значения и безопасность

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | :---: | --- | --- |
| `TC-BND-001` | Узкий контейнер (`260px`), fit, пустой `D1ScrollSticky`, XSS | ✅ | Узкий контейнер (`260px`), fit и пустой `<D1ScrollSticky/>` рендерятся без наложений; `<img src=x onerror=alert(1)>` экранирован (`0` `<img>`). | ![TC-BND-001](./screenshots/TC-BND-001-boundary-cases.png) |

### RSP — Адаптивность

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | :---: | --- | --- |
| `TC-RSP-001` | Desktop `1440x900` | ✅ | `bodyWidth=1440`, `mainBox=1280`, `0` переполнений. | — |
| `TC-RSP-002` | Tablet `768x1024` | ✅ | `bodyWidth=768`, `mainBox=736`, `0` переполнений. | — |
| `TC-RSP-003` | Mobile `375x812` и `320x568` | ✅ | `375x812` (`mainBox=351`), `320x568` (`mainBox=296`), `0` переполнений. | ![TC-RSP-003](./screenshots/TC-RSP-003-mobile-375x812.png) |

### A11Y — Доступность

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | :---: | --- | --- |
| `TC-A11Y-001` | Клавиатурная прокрутка области `role="region"` | ✅ | Область `[role="region"][aria-label="Horizontally scrollable release table"]` с `tabindex="0"` прокручивается `ArrowRight` / `ArrowLeft`. | — |

### LOG — Консоль и сеть

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | :---: | --- | --- |
| `TC-LOG-001` | Отсутствие ошибок консоли и сетевых сбоев | ✅ | `0` ошибок консоли, `0` предупреждений Vue, `50/50` сетевых запросов успешны (`0` ошибок). | — |

---

## 3. Инженерный и UX-аудит

- Переделанное демо с высокой таблицей (`18×8`/`18×12`), `--d1-scrollSticky-scrollHeight: 16px` и живым индикатором `contextScrollLeft` / `stickyScrollLeft` наглядно демонстрирует прилипание скроллбара к нижней границе экрана и синхронную двустороннюю прокрутку.

---

## 4. Журнал активных ошибок и регрессий

Активных ошибок не выявлено (лаг счётчика `stickyScrollLeft` в демо-странице исправлен через capture-слушатель и `requestAnimationFrame` и повторно проверен).


---

## Регрессионный кроссплатформенный прогон (2026-12-26)

- **Стенд:** `http://127.0.0.1:4186/component-scroll-sticky` (`Chrome 159`, `Firefox 162`, `WebKit 27.2`).
- **Результат:** `0` ошибок консоли/`pageerror`/`requestfailed`, `overflow: false` на всех разрешениях (`1920×1080`..`320×568`), Light/Dark/RTL. Двунаправленная синхронизация `context ↔ scroll` подтверждена (`syncWorks: true`), `position: sticky` на полосе прокрутки (`@include ui.left(0)` для RTL), на touch-устройствах (`hasTouch: true`) полоса скрывается (`display: none`), **`axe-core`: `0` нарушений внутри `.d1-scrollSticky` (Light & Dark)**.
- **Примечание по iOS Simulator:** `xcrun simctl` недоступен в окружении; проверка на нативном iOS Simulator не выполнялась.
- **Скриншоты:** `REG-ScrollSticky-chrome-light-1440x900.png`, `REG-ScrollSticky-chrome-dark-1440x900.png`, `REG-ScrollSticky-chrome-rtl-1440x900.png`, `REG-ScrollSticky-chrome-forced-colors.png`.

---

## Финальная проверка доступности и клавиатурной прокрутки (2026-12-26)

- **Стенд:** `http://127.0.0.1:4173/component-scroll-sticky` (Nitro `packages/demo/.output/server/index.mjs`).
- **Окружения:** Google Chrome `159.0.8154.113`, Mozilla Firefox `162.0.1`, WebKit `27.2`.
- **Изменение:** добавлен `tabindex: 0` в `ScrollStickyDesign.getContextBinds()` (`WCAG 2.1.1`).
- **Результаты:**
  - `scrollStickyContexts`: `7/7` имеют `tabindex="0"` (`missingTabindex: 0`) во всех 3 движках.
  - Клавиатурная прокрутка `ArrowRight`: Chrome `0 → 83px` (`true`), Firefox `0 → 90.63px` (`true`); WebKit headless `0 → 0` (требуется проверка нативного Safari/iOS).
  - `overflow`: `false` на `light1440`, `dark1440`, `rtl1440`, `mobile390` (`hasTouch: true`), `reflow320` во всех 3 движках.
  - `axe-core` (Chrome, без предсуществующих `document-title` / `heading-order` оболочки демо): **`0` нарушений** на `light1440`, `dark1440`, `mobile390` и `reflow320`.
  - Консоль / `pageerror` / сеть: `0` ошибок во всех 3 движках.
- **Примечание по iOS Simulator:** `xcrun simctl` недоступен в текущем окружении; проверка на нативном iOS Simulator не выполнялась.
