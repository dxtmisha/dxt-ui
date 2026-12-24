# Отчёт о визуальном и функциональном тестировании: `Skeleton` (`D1Skeleton`)

## 1. Резюме (Executive Summary)

- **Целевой компонент**: `Skeleton` ([packages/constructor/src/constructors/Skeleton](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Skeleton)) / `D1Skeleton`
- **Демонстрационная страница**: [DemoSkeletonPage.vue](file:///Users/tung/Documents/GitHub/dxt-ui/packages/demo/src/pages/components/DemoSkeletonPage.vue) (`http://localhost:3001/component-skeleton`)
- **Дата и время прогона**: 2026-12-24 20:55 (+07)
- **Окружение**: macOS (ARM64), Node.js v26.15.0, Vite v8.4.4
  - **Встроенный браузер (Baseline)**: `http://localhost:3001/component-skeleton` (Light/LTR)
  - **Chromium (Blink)**: Google Chrome (Playwright `channel: 'chrome'`), `1440×900`, `768×1024`, `375×812`
  - **WebKit (Safari engine)**: Playwright `webkit-2413`, `1440×900`, `768×1024`, `375×812`
  - **Firefox (Gecko)**: Playwright `firefox-1589` (`162.0.1`), `1440×900`.
  - **iOS Simulator (Mobile Safari)**: `iPhone 18 Pro` (`iOS 27.3`) — подтверждён рендеринг страницы.
- **Итог покрытия**:
  - **Chromium**: `12 / 12` сценариев пройдено (`0` ошибок).
  - **WebKit**: `11 / 11` применимых сценариев пройдено (`0` ошибок; `TC-VIS-004` выполнялся в Chromium).
  - **Firefox**: ключевые сценарии (`Toggle Active`, `aria-busy="true"`, `inert=true`) пройдены (`0` ошибок).
  - **Общий итог матрицы**: `✅ 12 / ⚠️ 0 / ❌ 0`.

---

## 2. Матрица результатов (Baseline Matrix)

### VIS — Визуальный рендеринг и соответствие дизайну

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | :---: | --- | --- |
| `TC-VIS-001` | Базовые активные и неактивные состояния | ✅ | Chromium & WebKit: `initialSkeletonCount: 20`; кнопка `Toggle Active` переключает `Active: true ↔ false`, маскируя и раскрывая контент. | ![TC-VIS-001](./screenshots/TC-VIS-001-basic-chromium.png) |
| `TC-VIS-002` | Все 9 классов `d1-skeleton__*` | ✅ | Chromium & WebKit: подтверждены `text` (32), `textVariant` (21), `background` (9), `backgroundVariant` (4), `backgroundBefore` (2), `backgroundAfter` (2), `border` (3), `borderVariant` (3), `none` (2). | — |
| `TC-VIS-003` | Scoped slot `#default` (`SkeletonClassesList`) | ✅ | Chromium & WebKit: `Toggle Slot Skeleton` корректно переключает слотовый скелетон (`Slot Active: false`). | — |
| `TC-VIS-004` | Тёмная тема (`.d1-dark`) и `prefers-reduced-motion` | ✅ | Chromium: корректное отображение в `.d1-dark`; при `reducedMotion: 'reduce'` `animationName: "none"`. | ![TC-VIS-004](./screenshots/TC-VIS-004-dark-mode-chromium.png) |

### INT — Функциональное поведение

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | :---: | --- | --- |
| `TC-INT-002` | Задержки `delay` / `delayHide` (`Toggle Delays`) | ✅ | Chromium & WebKit: переключение `Delays Active: true` и таймеры работают корректно. | — |
| `TC-INT-003` | Наследование провайдера и `D1SkeletonItem` | ✅ | Chromium & WebKit: подтверждена работа вложенных экземпляров и `11` элементов `D1SkeletonItem`. | — |
| `TC-INT-004` | Публичное API `expose.isActive()` | ✅ | Chromium, WebKit, Baseline: `Deactivate` → `isActive(): false`, `Activate Immediate` → `isActive(): true`. | — |
| `TC-INT-005` | Жизненный цикл (`v-if` монтаж/размонтирование при `delay=500`) | ✅ | Chromium & WebKit: `mountedCount: 1`, `unmountedCount: 0` без утечек и ошибок. | — |

### BND — Граничные случаи

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | :---: | --- | --- |
| `TC-BND-001` | Пустые скелетоны, `0`, Unicode, узкий контейнер и XSS | ✅ | Chromium & WebKit: пустые экземпляры стабильны, `<img src=x onerror=alert(1)>` отображён как текст (`hasXssImg: false`), Unicode и длинный токен переносятся корректно. | — |

### RSP — Адаптивность

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | :---: | --- | --- |
| `TC-RSP-001` | Проверка на `1440×900`, `768×1024`, `375×812` | ✅ | Chromium & WebKit: `scrollWidth === innerWidth` на всех трёх разрешениях. | ![TC-RSP-001](./screenshots/TC-RSP-001-mobile-375x812-chromium.png) |

### A11Y — Доступность

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | :---: | --- | --- |
| `TC-A11Y-001` | `aria-busy="true"` и блокировка `inert` | ✅ | Chromium, WebKit, Baseline: `aria-busy="true"`, `inert=true`, клик по `Protected Inner Action` заблокирован (`Inner Click Count: 0`); при выключении `invisible` атрибут `inert` снимается. | — |

### LOG — Здоровье runtime и среда

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | :---: | --- | --- |
| `TC-LOG-001` | Ошибки консоли, исключения и сеть | ✅ | Chromium & WebKit: `0` `consoleErrors`, `0` `pageErrors`, `0` `failedRequests`. | — |
| `ENV-MATRIX` | Firefox 162.0.1 & iOS 27.3 Safari | ✅ | Firefox 162.0.1 (`toggledOff: true`, `ariaBusy: "true"`, `inert: true`, `0` ошибок) и iPhone 18 Pro (iOS 27.3 Safari) подтверждены. | ![iOS-27.3](./screenshots/TC-RSP-002-ios-safari-27.3.png) |

---

## 3. Инженерный и UX-аудит

- `Skeleton` стабильно и единообразно работает в Blink и WebKit: неразрушающая разметка, `inert` + `aria-busy`, отключение пульсации при `prefers-reduced-motion: reduce`, все 9 CSS-классов `*-skeleton__*` и задержки `delay` / `delayHide` полностью подтверждены.

## 4. Журнал активных сбоев

Активных сбоев не обнаружено (`0 ❌`).
