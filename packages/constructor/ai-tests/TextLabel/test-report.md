# Отчёт о визуальном и функциональном тестировании: `TextLabel` (`D1TextLabel`)

## 1. Резюме (Executive Summary)

- **Целевой компонент**: `TextLabel` ([packages/constructor/src/constructors/TextLabel](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/TextLabel)) / `D1TextLabel`
- **Демонстрационная страница**: [DemoTextLabelPage.vue](file:///Users/tung/Documents/GitHub/dxt-ui/packages/demo/src/pages/components/DemoTextLabelPage.vue) (`http://localhost:3001/component-text-label`)
- **Дата и время прогона**: 2026-12-24 21:07 (+07)
- **Окружение**: macOS (ARM64), Node.js v26.15.0, Vite v8.4.4
  - **Встроенный браузер (Baseline)**: `http://localhost:3001/component-text-label` (Light/LTR)
  - **Chromium (Blink)**: Google Chrome (Playwright `channel: 'chrome'`), `1440×900`, `768×1024`, `375×812`
  - **WebKit (Safari engine)**: Playwright `webkit-2413`, `1440×900`, `768×1024`, `375×812`
  - **Firefox (Gecko)**: Playwright `firefox-1589` (`162.0.1`), `1440×900`.
  - **iOS Simulator (Mobile Safari)**: `iPhone 18 Pro` (`iOS 27.3`) — подтверждён рендеринг страницы.
- **Итог покрытия**:
  - **Chromium**: `9 / 9` сценариев пройдено (`0` ошибок).
  - **WebKit**: `8 / 8` применимых сценариев пройдено (`0` ошибок; `TC-VIS-002` выполнялся в Chromium).
  - **Firefox**: ключевые сценарии (`zeroText: "0"`, `emptyCount: 0`) пройдены (`0` ошибок).
  - **Общий итог матрицы**: `✅ 9 / ⚠️ 0 / ❌ 0`.

## 2. Матрица результатов (Baseline Matrix)

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | :---: | --- | --- |
| `TC-VIS-001` | Размеры `xs..lg`, `100`, слот `default` и теги | ✅ | Chromium & WebKit: все варианты рендерятся корректно. | ![TC-VIS-001](./screenshots/TC-VIS-001-basic-chromium.png) |
| `TC-VIS-002` | Тёмная тема (`.d1-dark`) | ✅ | Chromium: корректный контраст и отступы в `.d1-dark`. | ![TC-VIS-002](./screenshots/TC-VIS-002-dark-mode-chromium.png) |
| `TC-INT-001` | Цикл пропсов (`Size`, `Tag`, `Text / 0 / Empty`) | ✅ | Chromium, WebKit, Baseline: `0` отображается, `""` скрывает DOM-элемент, повторное восстановление работает. | — |
| `TC-INT-002` | Клик и `expose.elementHtml` | ✅ | Chromium, WebKit, Baseline: `DIV#demo-text-label-target`, событие `inspect` зафиксировано. | — |
| `TC-INT-003` | Жизненный цикл (`v-if` `Toggle Mount`) | ✅ | Chromium & WebKit: `unmounted: 0`, `remounted: 1`. | — |
| `TC-BND-001` | Пустые строки, `0`, Unicode, XSS, узкий блок | ✅ | Chromium & WebKit: пустые не рендерятся (`emptyBoxChildren: 0`), `0` виден, XSS экранирован. | — |
| `TC-RSP-001` | Адаптивность (`1440×900`, `768×1024`, `375×812`) | ✅ | Chromium & WebKit: `scrollWidth === innerWidth`. | ![TC-RSP-001](./screenshots/TC-RSP-001-mobile-375x812-chromium.png) |
| `TC-A11Y-001` | ARIA (`labelId`, `aria-labelledby`, `for`) | ✅ | Chromium & WebKit: `#a11y-label-heading` (`<h3>`) и `<label for="...">` корректны. | — |
| `TC-LOG-001` | Консоль, исключения и сеть | ✅ | Chromium & WebKit: `0` ошибок консоли, `0` pageErrors, `0` failed requests. | — |
| `ENV-MATRIX` | Firefox 162.0.1 & iOS 27.3 Safari | ✅ | Firefox 162.0.1 (`zeroText: "0"`, `emptyCount: 0`, `0` ошибок) и iPhone 18 Pro (iOS 27.3 Safari) подтверждены. | ![iOS-27.3](./screenshots/TC-RSP-002-ios-safari-27.3.png) |

## 3. Инженерный и UX-аудит

- Компонент `TextLabel` стабильно работает в обоих движках, корректно поддерживает семантические заголовки (`h2`–`h4`), `<label for>`, `labelId` и граничные значения.

## 4. Журнал активных сбоев

Активных сбоев не обнаружено (`0 ❌`).
