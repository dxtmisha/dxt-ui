# Отчёт о визуальном и функциональном тестировании: `Headroom` (`D1Headroom`)

## 1. Резюме (Executive Summary)

- **Целевой компонент**: `Headroom` ([packages/constructor/src/constructors/Headroom](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Headroom), [packages/constructor/src/classes/Headroom](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/classes/Headroom)) / `D1Headroom`
- **Демонстрационная страница**: [DemoHeadroomPage.vue](file:///Users/tung/Documents/GitHub/dxt-ui/packages/demo/src/pages/components/DemoHeadroomPage.vue) (`http://localhost:3001/component-headroom`)
- **Дата и время прогона**: 2026-12-24 20:45 (+07)
- **Окружение**: macOS (ARM64), Node.js v26.15.0, Vite v8.4.4
  - **Встроенный браузер (Baseline)**: `http://localhost:3001/component-headroom` (Light/LTR)
  - **Chromium (Blink)**: Google Chrome (Playwright `channel: 'chrome'`), `1440×900`, `768×1024`, `375×812`
  - **WebKit (Safari engine)**: Playwright `webkit-2413`, `1440×900`, `768×1024`, `375×812`
  - **Firefox (Gecko)**: Playwright `firefox-1589` (`162.0.1`), `1440×900`.
  - **iOS Simulator (Mobile Safari)**: `iPhone 18 Pro` (`iOS 27.3`, `1EC87723-4C78-4E94-99EF-11D79BBD9742`) — подтверждён рендеринг страницы.
- **Итог покрытия**:
  - **Chromium**: `15 / 15` сценариев пройдено (`0` ошибок).
  - **WebKit**: `14 / 14` применимых сценариев пройдено (`0` ошибок; `TC-VIS-004` выполнялся в Chromium).
  - **Firefox**: ключевые сценарии (`basicPos: sticky`, `disappearsTop: -113px`, `transformPercent: 1`, `eventsCount: true`) пройдены (`0` ошибок).
  - **Общий итог матрицы**: `✅ 15 / ⚠️ 0 / ❌ 0`.
- **Обнаруженный и исправленный дефект фикстуры**:
  - На широком экране (`1440×900`) исходные 7 абзацев `fillerParagraphs` в `DemoHeadroomPage.vue` давали `maxScrollTop = 103px`, из-за чего `TC-VIS-003` (`120px`) не достигал порога. После добавления 4 абзацев (`Paragraph 8–11`) `maxScrollTop` стал достаточным, и `TC-VIS-003` прошёл в обоих движках (`transformPercent: 1`, `transformValue: 120px`).

---

## 2. Матрица результатов (Baseline Matrix)

### VIS — Визуальный рендеринг и соответствие дизайну

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | :---: | --- | --- |
| `TC-VIS-001` | Базовый рендеринг и sticky-позиционирование | ✅ | Chromium & WebKit: `position: sticky`, `top: 0px`, `scrollTop: 100`, `topDelta: 1px`. | ![TC-VIS-001](./screenshots/TC-VIS-001-basic-sticky-chromium.png) |
| `TC-VIS-002` | Скрытие и появление в режиме `disappears` | ✅ | Chromium & WebKit: при прокрутке вниз `data-headroom="sticky"`, `data-headroom-direction="down"`, `--d1-headroom-sys-top: -113px`; при прокрутке вверх `direction="up"`, `--d1-headroom-sys-top: -39px`. | ![TC-VIS-002-hidden](./screenshots/TC-VIS-002-disappears-hidden-chromium.png) ![TC-VIS-002-revealed](./screenshots/TC-VIS-002-disappears-revealed-chromium.png) |
| `TC-VIS-003` | Прогрессивная трансформация (`transformThreshold: 120`) | ✅ | Chromium & WebKit: на `60px` → `percent: 0.5`, `value: 60px`; на `120px` → `percent: 1`, `value: 120px`. | ![TC-VIS-003](./screenshots/TC-VIS-003-transform-120-chromium.png) |
| `TC-VIS-004` | Внешний вид в тёмной теме (`.d1-dark`) | ✅ | Chromium: класс `.d1-dark` применён корректно, контраст и границы читаемы. | ![TC-VIS-004](./screenshots/TC-VIS-004-dark-mode-chromium.png) |

### INT — Функциональное поведение и состояния взаимодействия

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | :---: | --- | --- |
| `TC-INT-001` | Переключение `disappears` (`ON` → `OFF`) и очистка стилей | ✅ | Chromium & WebKit: `--d1-headroom-sys-top` удалён (`""`), `data-headroom="none"`. | — |
| `TC-INT-002` | Динамическая смена `transformThreshold` (`120` → `80` → `0`) | ✅ | Chromium & WebKit: на `80` → `value: 80px`, `percent: 1`; на `0` → `data-headroom="none"`, `data-headroom-transform` удалён. | — |
| `TC-INT-003` | Форматы `scrollElement`: селектор, ref и `window` | ✅ | Chromium & WebKit: все три режима фиксируют `data-headroom="sticky"` и корректный `--d1-headroom-sys-value`. | — |
| `TC-INT-004` | Публичное API `expose` (`isSticky`, `getValues`, `update`) | ✅ | Chromium & WebKit: `isSticky: true`, `getValues()` возвращает `value: 100`, `transformThreshold: 120`, `transformValue: 100`. | — |
| `TC-INT-005` | События `@headroom-scroll` и `@headroom-sticky` | ✅ | Chromium & WebKit: при прокрутке вниз `headroomScroll Count: 1`, `headroomSticky Count: 1`; при возврате `Count: 2`. | — |
| `TC-INT-006` | Жизненный цикл (`v-if` размонтирование и повторный монтаж) | ✅ | Chromium & WebKit: при размонтировании удаляется (`count: 0`), при повторном монтаже сразу определяет `data-headroom="sticky"`. | — |

### BND — Граничные случаи, устойчивость и безопасность

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | :---: | --- | --- |
| `TC-BND-001` | Пустой слот и `transformThreshold: 0` | ✅ | Chromium & WebKit: пустой `Headroom` рендерится без ошибок; при пороге `0` атрибут `data-headroom` не активируется (`null`). | — |
| `TC-BND-002` | Unicode, XSS-строка и узкий контейнер (`240px`) | ✅ | Chromium & WebKit: `<img src=x onerror=alert(1)>` отображён как текст (`hasImgElement: false`), Unicode и кириллица корректны, `narrowOverflowX: false`. | — |

### RSP — Адаптивность

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | :---: | --- | --- |
| `TC-RSP-001` | Проверка на `1440×900`, `768×1024`, `375×812` | ✅ | Chromium & WebKit: `scrollWidth === innerWidth` на всех трёх разрешениях без горизонтального переполнения. | ![TC-RSP-001](./screenshots/TC-RSP-001-mobile-375x812-chromium.png) |

### A11Y — Доступность (WCAG 2.2 AA и WAI-ARIA)

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | :---: | --- | --- |
| `TC-A11Y-001` | Полиморфные теги, ARIA и клавиатурная прокрутка | ✅ | Chromium & WebKit: теги `HEADER`, `NAV`, `DIV`, `SECTION` корректны; `PageDown` по сфокусированному скроллеру активирует `sticky`; переключение тега на `NAV` работает. | — |

### LOG — Здоровье runtime и среда

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | :---: | --- | --- |
| `TC-LOG-001` | Ошибки консоли, исключения страницы и сеть | ✅ | Chromium & WebKit: `0` `consoleErrors`, `0` `pageErrors`, `0` `failedRequests`. | — |
| `ENV-MATRIX` | Кросс-браузерность Firefox 162.0.1 & iOS 27.3 Safari | ✅ | Firefox 162.0.1 (`basicPos: sticky`, `disappearsTop: -113px`, `transformValue: 120px`, `0` ошибок) и iPhone 18 Pro (iOS 27.3 Safari) подтверждены. | ![iOS-27.3](./screenshots/TC-RSP-002-ios-safari-27.3.png) |

---

## 3. Инженерный и UX-аудит

- **Поведение компонента**: `Headroom` работает детерминированно и одинаково в Blink (Chromium) и WebKit (Safari engine). Режимы `disappears`, `transformThreshold`, все три типа `scrollElement`, события и `expose` подтверждены.
- **Замечание по демо-стилю**: В `DemoHeadroomPage.vue` модификатор `.demo-headroom-page__header--transform` использует полупрозрачную заливку поверх `transparent`, из-за чего прокрученный текст абзацев слегка просвечивает сквозь шапку при `transformPercent: 1`. Это свойство конкретного демо-примера, не самого конструктора `Headroom`.

## 4. Журнал активных сбоев

Активных сбоев компонента `Headroom` не обнаружено (`0 ❌`).
