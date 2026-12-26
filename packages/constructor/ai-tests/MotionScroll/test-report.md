# Отчёт о визуальном и функциональном тестировании: MotionScroll

## 1. Резюме (Executive Summary)

- **Тестируемый компонент:** `D1MotionScroll` (`@dxtmisha/constructor/MotionScroll`)
- **Исходные файлы:**
  - `packages/constructor/src/constructors/MotionScroll/` (`MotionScroll.ts`, `MotionScrollDesign.tsx`, `MotionScrollObserver.ts`, `MotionScrollState.ts`, `props.ts`, `types.ts`, `basicTypes.ts`, `style.scss`)
  - `packages/d1/src/components/Ui/MotionScroll/` (`D1MotionScroll.vue`, `props.ts`, `styleToken.scss`, `D1MotionScroll.stories.ts`, `D1MotionScroll.mdx`)
  - `packages/wiki/src/media/` (`props/wikiMotionScroll.ts`, `mdx/MotionScroll/*`, `descriptions/wikiDescriptionsMotionScroll.ts`)
- **Демо-страница:** `http://127.0.0.1:5175/component-motion-scroll` (`packages/demo/src/pages/components/DemoMotionScrollPage.vue`)
- **Дата и время запуска:** 2026-12-27T00:39+07:00
- **ОС:** macOS (lokal workspace `/Users/tung/Documents/GitHub/dxt-ui`)
- **Матрица браузеров и устройств:**
  - **Chromium (Blink):** `Chrome/159.0.8154.113` (Puppeteer headless, `/Applications/Google Chrome.app/Contents/MacOS/Google Chrome`) — полная матрица (1440×900, 1280×800, 768×1024, 375×812 DPR 2 touch, 320×568, `.d1-dark`, `dir="rtl"`).
  - **Built-in Browser Subagent:** `http://127.0.0.1:5175/component-motion-scroll` — базовый интерактивный и визуальный аудит (0 ошибок консоли, 0 проваленных запросов из 50).
  - **Firefox (Gecko):** `firefox/162.0.1` (Puppeteer headless, `/Applications/Firefox.app/Contents/MacOS/firefox`) — ключевой визуальный/поведенческий/DOM прогон на 1440×900.
  - **Safari (WebKit):** `Safari 27.2` (`/System/Cryptexes/App/usr/bin/safaridriver --port 4445`) — ключевой визуальный/DOM прогон на 1440×900.
  - **iOS Simulator:** ⏭️ Недоступен (`xcrun: error: unable to find utility "simctl"`). Проверка на iOS Simulator не выполнялась.
- **Автоматизированные проверки:**
  - Vitest (`packages/constructor`): **14/14 файлов, 19/19 тестов пройдено** (`MotionScroll` 7/7, `CalendarMultiple` 7/7; включая SSR, unit, integration, `MotionScrollObserver` fallback без `IntersectionObserver`, подавление первичного пересечения на `scrollTop = 0`, сброс `isCompensating` при размонтировании, `disabled`, `preserveScroll: false`, `scrollToPage`/`scrollToTop`/`scrollToBottom`).
  - Storybook Test Runner (`packages/storybook`): **1/1 файл, 9/9 stories (play-тестов) пройдено**.
  - Сборки: `packages/constructor`, `packages/wiki`, `packages/d1` — все завершены с кодом `0`.
- **Покрытие кейсов спецификации (`test-cases.md`):**
  - **Пройдено (`✅`):** 19
  - **Предупреждение / наблюдение (`⚠️`):** 1 (`TC-INT-003` — нативный CSS `overflow-anchor: auto` в Chromium компенсирует скролл даже при `preserveScroll: false`)
  - **Провалено (`❌`):** 0
  - **Пропущено (`⏭️`):** iOS Simulator (не установлен `xcrun simctl`)

## 2. Матрица результатов

### VIS — Визуальное отображение и соответствие дизайну

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | --- | --- | --- |
| `TC-VIS-001` | Базовый рендеринг (Chromium 1440×900) | ✅ | `DIV`, `overflow-y: auto`, `overflow-x: hidden`, `overscroll-behavior: contain`, сенсоры `1px`, `pointer-events: none`, `aria-hidden="true"`, `docOverflowX: false`, начальные значения: `Basic=0`, `Bounded=0`, `Disabled events=0`. | `![TC-VIS-001 Chromium](./screenshots/TC-VIS-001-chromium-1440x900.png)` |
| `TC-VIS-001` | Базовый рендеринг (Firefox 162.0.1, 1440×900) | ✅ | `DIV`, `overflow-y: auto`, 2 сенсора (`aria-hidden="true"`), `docOverflowX: false`, начальное значение `Basic=0`. | `![TC-VIS-001 Firefox](./screenshots/TC-VIS-001-firefox-1440x900.png)` |
| `TC-VIS-001` | Базовый рендеринг (Safari 27.2, 1440×900) | ✅ | `DIV`, `overflow-y: auto`, 2 сенсора (`aria-hidden="true"`), начальное значение `Basic=0`. | `![TC-VIS-001 Safari](./screenshots/TC-VIS-001-safari-1440x900.png)` |
| `TC-VIS-002` | Тёмная тема (`.d1-dark` + `prefers-color-scheme: dark`, Chromium) | ✅ | `backgroundColor: rgb(30, 41, 59)`, `color: rgb(248, 250, 252)`, высокий контраст текста и кнопок. Примечание: кнопка заголовка демо осталась `"Theme: Light"`, так как `.d1-dark` применён напрямую через скрипт. | `![TC-VIS-002](./screenshots/TC-VIS-002-chromium-dark-1440x900.png)` |
| `TC-VIS-003` | RTL и Unicode (Chromium 1440×900) | ✅ | `direction: "rtl"`, `overflowX: false`, корректно отображены `Tiếng Việt`, `Кириллица`, `العربية`, `🚀✨`. | `![TC-VIS-003](./screenshots/TC-VIS-003-chromium-rtl-1440x900.png)` |

### INT — Функциональное поведение и интерактивные состояния

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | --- | --- | --- |
| `TC-INT-001` | Двунаправленная прокрутка (`reachTop` / `reachBottom` / `v-model:page`) — Chromium, Firefox, Safari | ✅ | После исправления первичного снимка `IntersectionObserver` при монтировании сохраняется `page=0` (Chromium, Firefox, Safari). `Scroll Bottom` переводит `0 → 1`, `Scroll Top` возвращает `1 → 0` (Chromium и Firefox). | `![TC-INT-001](./screenshots/TC-INT-001-chromium-scroll.png)` |
| `TC-INT-002` | Границы `minPage`, `maxPage` и шаг `step` (Chromium, Subagent) | ✅ | При `step=2` значение корректно ограничивается `maxPage=4` (`isAtMax=true`) и `minPage=-4` (`isAtMin=true`), вызовы `setPage(-99)` / `setPage(99)` клампятся. | — |
| `TC-INT-003` | Сохранение позиции скролла (`preserveScroll: true` vs `false`) с `rAF` замером (Chromium) | ⚠️ | `preserveScroll: true`: `beforeTop=180`, `beforeHeight=498` -> `afterTop=300`, `afterHeight=618` (`scrollDelta=+120`, `heightDelta=+120`, стабильно во всех 8 кадрах `rAF`). При `preserveScroll: false` результат также `+120` из-за нативного CSS `overflow-anchor: auto` в Blink. Поведение при `preserveScroll: false` без браузерного scroll anchoring отдельно подтверждено unit-тестом `MotionScrollObserver.test.ts`. | `![TC-INT-003](./screenshots/TC-INT-003-chromium-preserve.png)` |
| `TC-INT-004` | Состояние `disabled` (Chromium, Subagent) | ✅ | Класс `.d1-motionScroll--disabled` присутствует, `Disabled: true`, `Page: 0`, `Edge Events Count: 0` не изменился при прокрутке вниз и вверх. | `![TC-INT-004](./screenshots/TC-INT-004-chromium-disabled.png)` |
| `TC-INT-005` | Полиморфный `tag` и приоритет `modelPage` над `page` (Chromium) | ✅ | Тег переключается `SECTION` -> `ARTICLE` -> `DIV`. Стартовое значение `active=3 (modelPage=3, page=0)` сохранилось без ложного сдвига. Изменение `page=1` сохраняет `active=3`; изменение `modelPage=4` обновляет `active=4`. | — |
| `TC-INT-006` | Экспортируемые методы (`Expose`, Chromium) | ✅ | `setPage(2)` -> `page=2 | min=false | max=true | element=DIV`; `setPage(-2)` -> `page=-2 | min=true | max=false | element=DIV`; `scrollToPage(1)` / `scrollToBottom()` -> `scrollTop=220`; `scrollToTop()` -> `scrollTop=0`. | — |

### BND — Граничные значения, отказоустойчивость и безопасность

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | --- | --- | --- |
| `TC-BND-001` | Пустой слот (Chromium) | ✅ | Рендерится с двумя сенсорами и пустым `.d1-motionScroll__content`. | — |
| `TC-BND-002` | Узкий контейнер (240px) и длинный неразрывный токен (Chromium) | ✅ | `clientWidth: 204`, `scrollWidth: 204`, `overflowX: false`, перенос работает чисто. | `![TC-BND-002](./screenshots/TC-BND-002-chromium-narrow.png)` |
| `TC-BND-003` | XSS-безопасный вывод содержимого слота (Chromium, Subagent) | ✅ | Выведена строка `<img src=x onerror=alert(1)>`, `hasImgElement: false`, XSS не выполнился. | — |

### RSP — Адаптивность и мобильное поведение

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | --- | --- | --- |
| `TC-RSP-001` | Десктоп 1280×800 (Chromium) | ✅ | `scrollWidth: 1280`, `innerWidth: 1280`, `hasOverflowX: false`. | `![TC-RSP-001](./screenshots/TC-RSP-001-chromium-1280x800.png)` |
| `TC-RSP-002` | Планшет 768×1024 (Chromium) | ✅ | `scrollWidth: 768`, `innerWidth: 768`, `hasOverflowX: false`. | `![TC-RSP-002](./screenshots/TC-RSP-002-chromium-768x1024.png)` |
| `TC-RSP-003` | Мобильные 375×812 (DPR 2, touch) и 320×568 (Chromium) | ✅ | 375×812: `hasOverflowX: false`; 320×568: `hasOverflowX: false`. Кнопки переносятся корректно. | `![TC-RSP-003 375](./screenshots/TC-RSP-003-chromium-375x812.png)` `![TC-RSP-003 320](./screenshots/TC-RSP-003-chromium-320x568.png)` |

### A11Y — Доступность (WCAG 2.2 AA / WAI-ARIA)

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | --- | --- | --- |
| `TC-A11Y-001` | Скрытие сенсоров (`aria-hidden="true"`, Chromium, Firefox, Safari) | ✅ | Все 26 сенсоров на странице (13 экземпляров, включая High-Volume Slides) имеют `aria-hidden="true"`. | — |
| `TC-A11Y-002` | Клавиатурная навигация (`role="region" tabindex="0"`, Chromium) | ✅ | Фокус на `motion-scroll-a11y`, `aria-label="Keyboard scrollable timeline"`, нажатия `PageDown` + `ArrowDown` увеличили `scrollTop` с `0` до `194`. | — |
| `TC-A11Y-003` | Дубликаты `id` и минимальные размеры интерактивных элементов (Chromium) | ✅ | `duplicateIds: []`, `smallButtons: []` (все кнопки ≥ 24px по WCAG 2.5.8). | — |

### LOG — Журнал выполнения, события и жизненный цикл

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | --- | --- | --- |
| `TC-LOG-001` | Ошибки консоли, `pageerror` и сетевые запросы (Chromium, Subagent) | ✅ | `consoleErrors: []`, `pageErrors: []`, `failedRequests: []` (0/50 ошибок). | — |
| `TC-LOG-002` | Монтирование и размонтирование `v-if` (Chromium) | ✅ | После `Unmount`: `false`, после `Mount`: `true`, без ошибок. | — |

## 3. Инженерный и UX-аудит

1. **Исправлен реальный дефект резервного слушателя `scroll` (`MotionScrollObserver.ts`)**:
   - В `addEventScroll` отсутствовал 3-й аргумент `isStart = true` у `this.registerEventItem('scroll', ..., true)`, из-за чего в средах без `IntersectionObserver` резервный пассивный слушатель `scroll` никогда не запускался.
   - Также усилена проверка наличия API: `typeof window.IntersectionObserver === 'function'`.
2. **Исправлено ложное срабатывание `IntersectionObserver` при монтировании (`MotionScrollObserver.ts`)**:
   - Ранее при монтировании контейнера на `scrollTop = 0` первичный callback `IntersectionObserver` сразу фиксировал пересечение `sentinelTop` и сдвигал страницу (`0 → -1`, а в секции `modelPage` с `3 → 2`, в `Disabled` — `Edge Events Count: 1`).
   - Добавлено отслеживание первичного снимка для каждого сенсора (`isTopInitialized`, `isBottomInitialized`, `initialScrollTop`) со сбросом в `disconnectObserver()` и сбросом `isCompensating = false` в `onUnmounted()`. Ложные первичные срабатывания подавляются, а при реальном скролле до первого callback смена страницы выполняется сразу.
3. **Нативное сохранение скролла в Blink (`overflow-anchor`)**:
   - В Chromium 159 `overflow-anchor: auto` автоматически сдвигает `scrollTop` на `+120px` при вставке элемента сверху даже при `:preserve-scroll="false"`. Явная компенсация `preserveScroll: true` в `MotionScrollObserver` остаётся критически полезной для движков без scroll anchoring или при `overflow-anchor: none`.
4. **Незначительные предупреждения/косметика**:
   - При запуске Storybook `D1MotionScroll.stories.ts` выводится `[WikiStorybook] onUpdate:modelPage not found` и `onUpdate:page not found` (от унаследованных `ModelPropsPage` обработчиков). На прохождение 9/9 play-тестов не влияет.
   - В демо-странице `Narrow (240px)` карточка имеет `max-width: 240px` внутри CSS Grid-ячейки, что создаёт чуть больший отступ справа перед `Unicode + RTL`. Бейдж `Scrolling` отображается в состоянии покоя.
5. **Ограничение среды**:
   - iOS Simulator недоступен (`xcrun simctl` не установлен), поэтому проверка Mobile Safari / touch-клавиатуры iOS не выполнялась.

## 4. Журнал дефектов и исправлений

| ID / Источник | Приоритет | Статус | Причина | Исправление | Повторная проверка |
| --- | --- | --- | --- | --- | --- |
| `TC-INT-001` / `MotionScrollObserver.ts` (комментарий пользователя) | P1 | ✅ Исправлено | При первичном монтировании со `scrollTop = 0` первичный callback `IntersectionObserver` вызывал ложный `reachTop` (`0 → -1`, а также `modelPage: 3 → 2`), а `onUnmounted()` не сбрасывал `isCompensating`. | Добавлены `isTopInitialized`, `isBottomInitialized`, `initialScrollTop` с подавлением первичного снимка без скролла, отложенный `triggerShift` после обхода всех записей batch и сброс флагов в `disconnectObserver()` / `isCompensating = false` в `onUnmounted()`. | Vitest `MotionScroll` + `CalendarMultiple` (14/14, 19/19 ✅), `constructor` & `d1` build (exit 0), Storybook (9/9 ✅), Chromium / Firefox / Safari (`initialBasicPage=0`, `0→1→0` ✅). |
| `MotionScrollObserver.ts` (найден при расширении unit-тестов) | P1 | ✅ Исправлено | `registerEventItem('scroll', ...)` вызывался без `isStart = true`, резервный слушатель `scroll` не стартовал при отсутствии `IntersectionObserver`. | Добавлен `true` в `registerEventItem` и проверка `typeof window.IntersectionObserver === 'function'`. | `MotionScrollObserver.test.ts` (5/5 ✅), `packages/constructor` build (exit 0), `packages/d1` build (exit 0), Storybook (9/9 ✅). |
| `wikiDescriptionsMotionScroll.ts` (найден при `d1` build) | P1 | ✅ Исправлено | Конфликт имени story ID `MotionScrollExpose` с импортированным типом `MotionScrollExpose` (`TS2395`). | Переименован story ID в `MotionScrollExposedMethods`. | `wiki` build (exit 0), `d1` `npm run ui` & build (exit 0), Storybook (9/9 ✅). |
| `wikiDescriptionsMotionScroll.ts` (найден при ревью `D1MotionScroll.mdx`) | P2 | ✅ Исправлено | В `documentation.body` присутствовали `<Story of={Component.MotionScroll}/>` и `<Controls />`, не импортированные в сгенерированном MDX. | Удалены дублирующие теги из `documentation.body` (главная история уже отображается через `<StorybookMain>`). | `D1MotionScroll.mdx` проверен, 0 лишних тегов, 0 `MotionScrollTest...` stories. |
