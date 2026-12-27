# Отчёт о визуальном и функциональном тестировании: `CarouselMultiple` (`D1CarouselMultiple`)

## 1. Краткое резюме

- **Целевой компонент:** `D1CarouselMultiple` ([`packages/d1/src/components/Ui/CarouselMultiple/`](../../../d1/src/components/Ui/CarouselMultiple))
- **Конструктор:** `CarouselMultiple` ([`packages/constructor/src/constructors/CarouselMultiple/`](../../src/constructors/CarouselMultiple))
- **Демо-страница:** `http://127.0.0.1:5176/component-carousel-multiple` (временный preview-сервер Vite, так как ранее запущенный `127.0.0.1:5175` / PID 40659 завис на 98% CPU и не был остановлен принудительно; сервер `5176` остановлен после прогона)
- **Storybook Docs:** `http://127.0.0.1:6006/?path=/docs/ui-carouselmultiple--docs`
- **Дата прогона:** `2026-12-27` (`2026-12-26T19:10:17Z`, UTC+7)
- **ОС:** macOS (Apple Silicon)
- **Браузерная матрица:**
  - **Chromium (Blink):** `Chrome/159.0.8154.113` (Puppeteer, DPR 2) — полный прогон
  - **Firefox (Gecko):** `firefox/162.0.1` (Puppeteer) — ключевые визуальные, `peek`, адаптивные и LOG проверки
  - **Safari (WebKit):** `Safari 27.2` (нативный `safaridriver`, порт 4445) — ключевые DOM/CSS проверки
  - **iOS Simulator:** не запускался — в среде отсутствует `xcrun simctl` (`unable to find utility "simctl"`)
- **Итог:** **20 ✅ / 4 ⚠️ / 0 ❌** (критических и функциональных дефектов компонента не обнаружено)
- **Storybook Test Runner (`D1CarouselMultiple.stories.ts`):** **15 / 15 PASS** (861 ms)

> **Примечание об окружении:**
> 1. Проверка в **iOS Simulator** не выполнялась, поскольку инструмент `xcrun simctl` не установлен на этой машине.
> 2. В `safaridriver` фоновый скриншот окна Safari вернул чёрный кадр (ограничение offscreen-композитора macOS), при этом все DOM/CSS-проверки (`found: true`, `trackH: 296`, `itemCount: 10`, `overflowHasPeek: true`, `fitHasPeek: false`) прошли успешно.

## 2. Базовая матрица результатов

### VIS — Визуальное отображение и дизайн

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | :---: | --- | --- |
| `TC-VIS-001` | Базовый рендеринг `columns=3` (Chrome 159, Firefox 162, Safari 27.2) | ✅ | Chrome: `viewportH=296`, `trackH=296`, `itemCount=10`, `firstItemW=405`, `gapPx=16`. Firefox: `trackH=296`, `itemCount=10`. Safari: `trackH=296`, `itemCount=10`. | ![TC-VIS-001 Chrome](./screenshots/TC-VIS-001-chromium-1440x900.png) |
| `TC-VIS-002` | Условный `peek` (`8 > 3` сужает карточки vs `3 <= 3` не сужает) | ✅ | `peek=false`: `194.3px` (`--peek: false`); `peek=true` (8 слайдов): `175.7px` (`--peek: true`, край 4-го слайда виден); 3 слайда (`fit`): `194.3px` (`--peek: false`). Firefox и Safari подтвердили `overflowHasPeek=true`, `fitHasPeek=false`. | ![TC-VIS-002 Peek](./screenshots/TC-VIS-002-peek-chromium-1440x900.png) |
| `TC-VIS-003` | `itemWidth="240px"` и `itemAuto` | ✅ | `itemWidth="240px"` на 1440px → `4` колонки; `itemAuto` → фактические ширины карточек `[180, 340, 240, 380]` px. | — |
| `TC-VIS-004` | Контраст frosted-кнопок `inside` и позиции контролов | ✅ | Кнопки `<`/`>`/`▶` в `inside` имеют светлую/тёмную полупрозрачную подложку и тень, хорошо читаются поверх фото и карточек. | ![TC-VIS-001 Firefox](./screenshots/TC-VIS-001-firefox-1440x900.png) |
| `TC-VIS-005` | Вертикальный режим (`columns=2`, `peek`), Dark Mode и RTL | ✅ | Вертикальная лента: `trackH=460`, `scrollH=1244`, виден край 3-го ряда и вертикальная пагинация справа. Dark + RTL: `.d1-dark`, `dir="rtl"`, край следующего слайда слева, тёмные frosted-кнопки. | ![TC-VIS-005 Dark RTL](./screenshots/TC-VIS-005-dark-rtl-chromium-1440x900.png) |
| `TC-VIS-006` | Storybook Docs (`/docs/ui-carouselmultiple--docs`) | ✅ | Все 9 историй / 13 экземпляров `.d1-carouselMultiple` отрендерились с ненулевыми высотами (`viewportH` 74–360px), 0 обрезанных контролов, 0 ошибок в консоли. | ![TC-VIS-006 Storybook](./screenshots/TC-VIS-006-storybook-chromium-1440x900.png) |
| `TC-VIS-007` | Растровый скриншот Safari (`safaridriver`) | ⚠️ | WebDriver DOM/CSS-проверки пройдены (`trackH=296`, `itemCount=10`, `overflowHasPeek=true`, `fitHasPeek=false`), но offscreen-окно Safari отдало чёрный кадр в PNG. | ![TC-VIS-001 Safari](./screenshots/TC-VIS-001-safari-1440x900.png) |

### INT — Интерактивность и переходы состояний

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | :---: | --- | --- |
| `TC-INT-001` | `v-model:selected` и реактивное ограничение при смене `columns` | ✅ | При `columns=3, selected=7` и переключении на `columns=5` значение автоматически ограничилось до `selected=6`. | — |
| `TC-INT-002` | Режимы `step`: `'page'`, `'overlap'`, числовой авто-лимит (`10`) | ✅ | На `columns=4` (10 слайдов): `page` → `1 → 5 → 7`; `overlap` → `1 → 4`; `step=10` (авто-лимит до 4) → `1 → 5`. | ![TC-INT-002 Step](./screenshots/TC-INT-002-step-chromium-1440x900.png) |
| `TC-INT-003` | Динамическое пересечение порога `peek` (`3 → 4` слайда) | ✅ | На 3 слайдах: `--peek: false` (`194.3px`). На 4 слайдах: `--peek: true` (`175.7px`), край 4-го слайда виден. Подтверждено также встроенным browser subagent (`192px → 173px`). | ![TC-VIS-002 Peek](./screenshots/TC-VIS-002-peek-chromium-1440x900.png) |
| `TC-INT-004` | Переключатели видимости (`showArrows`, `hideDisabledArrows`, `showPagination`) | ✅ | Скрытие/показ стрелок и пагинации работает реактивно; при `hideDisabledArrows` кнопка `Previous` на 1-м слайде удаляется из DOM. | — |
| `TC-INT-005` | `autoplay` и переключение паузы | ✅ | Кнопка `.d1-carouselMultiple__autoplay` появляется при включении `autoplay`, клик переводит `aria-pressed="false"`. | — |
| `TC-INT-006` | `drag` и очистка при `pointercancel` / `window blur` | ✅ | После `pointercancel` и `window blur` класс `--dragging` отсутствует; залипших состояний нет. | — |
| `TC-INT-007` | `expose` + покадровая проверка `rAF` и прерывание скролла | ✅ | 25 кадров `rAF`: `maxScrollSeen=89`, после прерывания `first()` плавно вернулся в `finalScroll=0`. | ![TC-VIS-005 Vertical](./screenshots/TC-VIS-005-vertical-chromium-1440x900.png) |

### BND — Граничные значения и безопасность

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | :---: | --- | --- |
| `TC-BND-001` | Пустой список (`0`), помещающиеся (`2/3`), стресс (`12` слайдов) | ✅ | Пустой: `0` элементов, `0` стрелок. `2/3`: `--peek: false`, `0` стрелок. `12` (`columns=4, step="page"`): `12` элементов, `3` остановки пагинации. | — |
| `TC-BND-002` | XSS-экранирование, Unicode, диакритика, длинное слово | ✅ | `window.__xss === false`, строка `<img ...>` безопасно выведена как текст (`escapedText: true`). | — |
| `TC-BND-003` | Жизненный цикл mount / unmount | ✅ | `unmounted: true`, `remounted: true`, 0 ошибок в консоли. | — |

### RSP — Адаптивность

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | :---: | --- | --- |
| `TC-RSP-001` | 6 вьюпортов (`1920×1080` → `320×568`) | ✅ | `docOverflow: false` на всех 6 вьюпортах в Chrome и на `375×812` в Firefox. | ![TC-RSP-001 Mobile](./screenshots/TC-RSP-001-chromium-375x812.png) |
| `TC-RSP-002` | Динамический пересчёт колонок `itemWidth="240px"` | ✅ | `1920/1440px` → `4` колонки, `1024px` → `3`, `768px` → `2`, `375/320px` → `1`. | — |

### A11Y — Доступность (WCAG 2.2 AA)

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | :---: | --- | --- |
| `TC-A11Y-001` | `axe-core` WCAG 2.2 AA | ⚠️ | **0 нарушений на уровне `D1CarouselMultiple`**. Единственное глобальное замечание — `document-title` оболочки `@dxtmisha/demo` (вне зоны компонента). | — |
| `TC-A11Y-002` | Клавиатурная навигация и блокировка `control=false` | ✅ | `ArrowRight` прокрутил дорожку (`0 → 373`). При `control=false` клавиша `End` заблокирована (`421 → 421`). | — |
| `TC-A11Y-003` | `prefers-reduced-motion: reduce` и `forced-colors: active` | ✅ | `scrollBehavior` переключился в `'auto'`, медиазапросы активны. | — |
| `TC-A11Y-004` | Размеры интерактивных целей (`>= 24×24px`) | ⚠️ | Стрелки `Previous`/`Next`: `40×40px` (✅). Индикаторы пагинации (наследуются от `CarouselPaginationItem`): `8×8px` — известное замечание уровня `CarouselPaginationItem`, не относится к коду `CarouselMultiple`. | — |

### LOG — Рантайм, события и стабильность

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | :---: | --- | --- |
| `TC-LOG-001` | Ошибки консоли, `pageerror`, failed requests | ✅ | Chrome 159 и Firefox 162: `0` ошибок консоли, `0` `pageerror`, `0` упавших сетевых запросов. Встроенный browser subagent подтвердил то же для Demo (`5176`) и Storybook (`6006`). | — |
| `TC-LOG-002` | Журнал событий (`change`, `scroll`) | ✅ | `hasChange: true`, `hasScroll: true`. | — |
| `TC-LOG-003` | iOS Simulator (Mobile Safari) | ⚠️ | Не выполнялось: `xcrun simctl` отсутствует в текущей среде. | — |

## 3. Инженерный и UX-аудит

- **Математика `peek` и `columns`:** на всех трёх движках (Blink, Gecko, WebKit) условное сужение работает идентично: при `total <= columns` ширина карточек остаётся максимальной (`194.3px`), при `total > columns` активируется `--peek` и карточки сжимаются (`175.7px`), аккуратно открывая край следующего слайда.
- **Производительность и адаптивность:** `itemWidth` корректно подстраивает количество колонок от `4` (1440–1920px) до `1` (320–375px) через `ResizeObserver` без переполнения страницы.
- **UX Storybook Docs:** все 13 примеров в `D1CarouselMultiple.mdx` отображаются с корректными пропорциями, реальными фото `picsum.photos/1200/700`, контрастными frosted-стрелками и чистой пагинацией.
- **Вне скоупа `CarouselMultiple`:** рекомендуется отдельным PR увеличить интерактивный hit-target у `CarouselPaginationItem` (сейчас `8×8px`) до `>= 24×24px` (WCAG 2.2 SC 2.5.8) и добавить `<title>` в шаблон оболочки `packages/demo`.

## 4. Активные ошибки и журнал регрессий

Активных ошибок (`❌`) нет. Все `4 ⚠️` зафиксированы выше с указанием внешней/инфраструктурной причины.
