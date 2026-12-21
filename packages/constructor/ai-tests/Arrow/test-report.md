# Отчёт о тестировании: `Arrow` (`D1Arrow`)

## 1. Executive summary

- **Компонент:** `D1Arrow` ([D1Arrow.vue](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/Arrow/D1Arrow.vue))
- **Конструктор:** [Arrow](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Arrow)
- **URL:** `http://localhost:3001/component-arrow`
- **Демо-страница:** [DemoArrowPage.vue](file:///Users/tung/Documents/GitHub/dxt-ui/packages/demo/src/pages/components/DemoArrowPage.vue)
- **Дата прогона:** 2026-12-21T16:17+07:00
- **Среда:** Chromium (webview), macOS, `1440×900`, `768×1024`, `375×812`, `320×568`
- **Тема / локаль:** светлая тема (по умолчанию), `en` демо-метки
- **Авторизация / backend:** не требуется (статическая демо-страница без API)
- **Итог:** **14 ✅ / 0 ⚠️ / 0 ❌ / 0 ⏭️** (все 14 кейсов пройдены в Chromium, включая живую проверку смены темы `.d1-dark` и направления `RTL` через глобальные кнопки в `App.vue`).
- **Автоматические проверки и сборка после правок:** `vitest` — **11/11 файлов, 115/115 тестов пройдено**; `eslint` — **0 ошибок**; `vue-tsc` (`constructor`) — **0 ошибок**; сборка `@dxtmisha/constructor` и `@dxtmisha/d1` (`19.26s`) прошла успешно.

## 2. Baseline matrix

### VIS — Визуальный рендеринг

| ID | Scenario | Status | Actual Result | Screenshot |
| --- | --- | --- | --- | --- |
| `TC-VIS-001` | Статические позиции (`top`, `bottom`, `left`, `right`) | ✅ | Все 4 стрелки видны (`svgBox 144×76` вокруг `120×52`), точные `points`: top `0, 12 6, 0 12, 12`, bottom `0, 0 6, 12 12, 0`, left `12, 0 0, 6 12, 12`, right `0, 0 12, 6 0, 12`. Цвет совпадает с карточками `rgb(30, 41, 59)`. | ![TC-VIS-001](./screenshots/TC-VIS-001-top-chromium-1440x900.png) |
| `TC-VIS-002` | Размеры (`sm`, `md`, `lg`) | ✅ | `sm`: `--d1-arrow-sys-height: 8px`, `points="0, 8 4, 0 8, 8"`; `md`: `12px`, `points="0, 12 6, 0 12, 12"`; `lg`: `16px`, `points="0, 16 8, 0 16, 16"`. | ![TC-VIS-002](./screenshots/TC-VIS-001-top-chromium-1440x900.png) |
| `TC-VIS-003` | Наследование фона, рамки и радиуса | ✅ | `Solid Surface`: нет `data-arrow` и `.d1-arrow__border`. `Bordered 2px` и `Rounded + Border (lg)`: `data-arrow="border"`, per-side `--d1-arrow-sys-borderWidthTop/Right/Bottom/Left: 2px`, `.d1-arrow__border` имеет `border-style: inherit`, рамка чёткая, аналитический `clip-path` чисто вырезает участок под стрелкой. | ![TC-VIS-003](./screenshots/TC-VIS-001-top-chromium-1440x900.png) |
| `TC-VIS-004` | Автопозиционирование по всем форматам `elementTarget` | ✅ | Все 5 карточек (`CSS Selector`, `Element Ref`, `Auto Bottom`, `Auto Horizontal Left`, `Auto Horizontal Right`) указывают ровно на свои цели с корректным `--d1-arrow-sys-shift`. | ![TC-VIS-004](./screenshots/TC-VIS-004-mid-chromium-1440x900.png) |

### INT — Функциональное поведение

| ID | Scenario | Status | Actual Result | Screenshot |
| --- | --- | --- | --- | --- |
| `TC-INT-001` | Интерактивная арена, `Force update()`, `Switch Target & update()` | ✅ | `Top Left` → `top` (`47.12px`), `Top Right` → `top` (`149.44px`), `Bottom Center` → `bottom` (`99.44px`), клик по арене → `bottom` (`149.80px`), `Force update()` (`calls: 5`), переключение `Dynamic Target Arrow`: `left` → `right` (`calls: 6`) → `left` (`calls: 7`). | ![TC-INT-001](./screenshots/TC-VIS-004-mid-chromium-1440x900.png) |
| `TC-INT-002` | Динамическое переключение `position` | ✅ | Все 5 режимов (`top`, `bottom`, `left`, `right`, `auto`) корректно обновили классы `--direction--*`/`--position--*`, `points` и `clipPath`. | — |
| `TC-INT-003` | Масштабируемый родитель (`transform: scale(0.4)`) | ✅ | При `scale(0.4)` (`88×20.8`) и `scale(1)` (`220×52`) получены идентичные `direction--top`, `--d1-arrow-sys-shift: 110px` и `clipPath`; после `Update Scaled Arrow` inline-стили не остались (`style="--d1-arrow-sys-height: 12;"`). | ![TC-INT-003](./screenshots/TC-BND-001-bottom-chromium-1440x900.png) |
| `TC-INT-004` | Смена темы (`.d1-dark`) и `RTL` при активном `data-arrow="border"` | ✅ | Через глобальные кнопки в `App.vue`: `Bordered 2px` обновился `rgb(255, 255, 255)` → `rgb(30, 41, 59)` (фон) и `rgb(30, 41, 59)` → `rgb(226, 232, 240)` (рамка), `data-arrow="border"` сохранён; `Solid Surface`: `rgb(30, 64, 175)` → `rgb(191, 219, 254)`. В `Dark + RTL` раскладка и рамки корректно отзеркалились. После возврата в `Light + LTR` все цвета восстановились. | ![TC-INT-004 dark](./screenshots/TC-INT-004-dark-ltr-chromium-1440x900.png) ![TC-INT-004 rtl](./screenshots/TC-INT-004-dark-rtl-chromium-1440x900.png) |
| `TC-INT-005` | Жизненный цикл (`Unmount Arrow` / `Mount Arrow`) | ✅ | Количество `.d1-arrow` изменилось `28 → 27 → 28` (после добавления `TC-INT-006`); после повторного монтирования восстановлены `data-arrow="border"`, `--d1-arrow-sys-height: 12`, `points` и `clipPath`. | ![TC-INT-005](./screenshots/TC-BND-001-bottom-chromium-1440x900.png) |
| `TC-INT-006` | Прокрутка вложенного scroll-контейнера (`capture: true`) | ✅ | Без ручного `update()`: `0px` → `347.17px`, `150px` → `197.17px` (ровно `-150px`), `300px` → `56.67px` (центр видимой области `[33, 146.34]` целевого элемента), возврат `0px` → `347.17px`. `clipPath` сместился синхронно. | ![TC-INT-006 left](./screenshots/TC-INT-006-scroll-left-chromium-1440x900.png) ![TC-INT-006 center](./screenshots/TC-INT-006-scroll-center-chromium-1440x900.png) ![TC-INT-006 right](./screenshots/TC-INT-006-scroll-right-chromium-1440x900.png) |

### BND — Граничные значения и устойчивость

| ID | Scenario | Status | Actual Result | Screenshot |
| --- | --- | --- | --- | --- |
| `TC-BND-001` | Пустой/отсутствующий/пробельный target, default `position`, `Narrow Box` | ✅ | Первые 5 карточек получили `d1-arrow--direction--hide` и скрыли `<svg>`; `Narrow Box` (`120×52` в `180px`) отображается ровно, без клиппинга и переноса. | ![TC-BND-001](./screenshots/TC-BND-001-bottom-chromium-1440x900.png) |

### RSP — Адаптивная вёрстка

| ID | Scenario | Status | Actual Result | Screenshot |
| --- | --- | --- | --- | --- |
| `TC-RSP-001` | Проверка `1440×900`, `768×1024`, `375×812`, `320×568` | ✅ | `htmlWidth === viewportWidth` на всех 4 разрешениях (`1440`, `768`, `375`, `320`), `overflowingCards: []`, на мобильном карточки выстраиваются вертикально без перекрытий. | ![TC-RSP-001](./screenshots/TC-RSP-001-mobile-chromium-375x812.png) |

### A11Y — Доступность

| ID | Scenario | Status | Actual Result | Screenshot |
| --- | --- | --- | --- | --- |
| `TC-A11Y-001` | `aria-hidden`, фокус, имена кнопок, заголовки | ✅ | Все `28/28` `.d1-arrow` имеют `aria-hidden="true"` и не имеют `tabindex`; секция `Accessibility` имеет `role="status"` и `aria-label`; иерархия заголовков исправлена: `h1=1`, `h2=11`, `h3=0`, `h4=0`. | — |

### LOG — Runtime и сеть

| ID | Scenario | Status | Actual Result | Screenshot |
| --- | --- | --- | --- | --- |
| `TC-LOG-001` | Консоль и сетевые запросы | ✅ | **0** ошибок в консоли, **0** неудачных сетевых запросов (`>= 400`) из **50**. (Первичное `page.goto` достигло таймаута 10с до idle, но страница и все 27 стрелок отрендерились полностью.) | — |

## 3. Engineering and UX audit

- **Конструктор `Arrow` (подтверждённые улучшения, уже внесены):**
  - Исправлен `ArrowTheme.getSnapshot()` (`ArrowTheme.ts:75-96`), который читал прозрачный `borderColor` из-за активного `data-arrow="border"`.
  - Усилена SSR-проверка в `ArrowElement.getRectUnscaled()` (`ArrowElement.ts:133`).
  - Удалён мёртвый код в `ArrowParent.ts:141-143` и избыточный optional chaining в `ArrowPosition.ts:105-107`.
  - Исправлен `ArrowEvent.ts:109` (`{ passive: true, capture: true }` для перехвата прокрутки вложенных контейнеров), проверен unit-тестом и визуальным кейсом `TC-INT-006`.
- **Открытые рекомендации:**
  - `DemoArrowPage.vue`: добавить переключатель светлой/тёмной темы для интерактивной проверки `TC-INT-004` в браузере и выровнять уровни заголовков.
  - `style.scss`: при необходимости автономного использования без `packages/styles/src/styles/init.scss` добавить `border-style: inherit` для `&__border`.

## 4. Active failure and regression log

Активных провалов (`❌`), предупреждений (`⚠️`) и пропусков (`⏭️`) нет — все 14/14 кейсов пройдены (`TC-INT-004` закрыт живой проверкой в браузере после добавления глобальных кнопок темы и `LTR`/`RTL` в `App.vue`).
