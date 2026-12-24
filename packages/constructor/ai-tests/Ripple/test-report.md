# Отчёт о визуальном и функциональном тестировании: `Ripple` (`D1Ripple`)

## 1. Резюме (Executive Summary)

- **Целевой компонент**: `Ripple` ([packages/constructor/src/constructors/Ripple](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Ripple)) / `D1Ripple`
- **Демонстрационная страница**: [DemoRipplePage.vue](file:///Users/tung/Documents/GitHub/dxt-ui/packages/demo/src/pages/components/DemoRipplePage.vue) (`http://localhost:3001/component-ripple`)
- **Дата и время прогона**: 2026-12-24 22:30 (+07)
- **Окружение**: macOS (ARM64), Node.js v26.15.0, Vite v8.4.4
  - **Встроенный браузер (Baseline)**: `http://localhost:3001/component-ripple` (Light/LTR)
  - **Chromium (Blink)**: Google Chrome (Playwright `channel: 'chrome'`), `1440×900`, `768×1024`, `375×812`
  - **Firefox (Gecko)**: Playwright `firefox-1589` (`162.0.1`), `1440×900`, `768×1024`, `375×812`
  - **WebKit (Safari engine)**: Playwright `webkit-2413`, `1440×900`, `768×1024`, `375×812`
  - **iOS Simulator (Mobile Safari)**: `iPhone 18 Pro` (`iOS 27.3`, `1EC87723-4C78-4E94-99EF-11D79BBD9742`)
- **Итог покрытия**:
  - **Chromium**: `10 / 10` сценариев пройдено (`0` ошибок).
  - **Firefox**: `9 / 9` применимых сценариев пройдено (`0` ошибок).
  - **WebKit**: `9 / 9` применимых сценариев пройдено (`0` ошибок).
  - **Общий итог матрицы**: `✅ 10 / ⚠️ 0 / ❌ 0`.

## 2. Матрица результатов (Baseline Matrix)

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | :---: | --- | --- |
| `TC-VIS-001` | Базовый рендеринг, формы и наследование палитры | ✅ | Chromium, Firefox, WebKit & Baseline: карточка, формы (`rounded`, `pill`, `circle`) и палитры (`red`, `blue`) рендерятся корректно. | ![TC-VIS-001](./screenshots/TC-VIS-001-basic-chromium.png) |
| `TC-VIS-002` | Тёмная тема (`.d1-dark`) и `prefers-reduced-motion: reduce` | ✅ | Chromium: `.d1-dark` рендерится корректно; при `reducedMotion: 'reduce'` `.d1-ripple` получает `display: none`. | ![TC-VIS-002](./screenshots/TC-VIS-002-dark-mode-chromium.png) |
| `TC-INT-001` | Создание волны по клику и автоочистка DOM | ✅ | Chromium, Firefox, WebKit & Baseline: создаётся `1` `.d1-ripple__item` и после анимации/перехода удаляется (`cleanedUpCount: 0`). | — |
| `TC-INT-002` | Состояние `disabled` блокирует клик и `addCenter()` | ✅ | Chromium, Firefox, WebKit & Baseline: `disabledWaveCount: 0` внутри отключённой карточки. | — |
| `TC-INT-003` | Программное API `expose` (`Burst (3 waves)`) | ✅ | Chromium, Firefox, WebKit & Baseline: волны создаются программно в заданных координатах и очищаются. | — |
| `TC-INT-004` | Жизненный цикл (`v-if` `Toggle Mount`) | ✅ | Chromium, Firefox & WebKit: корректное размонтирование и повторный монтаж. | — |
| `TC-BND-001` | Скрытый контейнер `display: none` (`Trigger Hidden Ripple`) | ✅ | Chromium, Firefox & WebKit: `hiddenWaves: 0`. | — |
| `TC-RSP-001` | Адаптивность (`1440×900`, `768×1024`, `375×812`) + iOS 27.3 Safari | ✅ | Chromium, Firefox, WebKit (`scrollWidth === innerWidth`) и iOS 27.3 Safari Simulator подтверждены. | ![TC-RSP-001](./screenshots/TC-RSP-001-mobile-375x812-chromium.png) ![iOS-27.3](./screenshots/TC-RSP-002-ios-safari-27.3.png) |
| `TC-A11Y-001` | `aria-hidden="true"` и клавиатурная активация (`Enter`/`Space`) | ✅ | Chromium, Firefox & WebKit: `aria-hidden="true"`, `Enter` + `Space` увеличивают `Accessible Activations: 2`. | — |
| `TC-LOG-001` | Ошибки консоли, исключения и сеть | ✅ | Chromium, Firefox & WebKit: `0` `consoleErrors`, `0` `pageErrors`, `0` `failedRequests`. | — |

## 3. Инженерный и UX-аудит

- `Ripple` стабильно создаёт и очищает DOM-волны по `onanimationend` / `ontransitionend` во всех трёх движках (Blink, Gecko, WebKit) и в Mobile Safari (`iOS 27.3`), корректно отключается при `prefers-reduced-motion: reduce` и скрытии контейнера (`display: none`).

## 4. Журнал активных сбоев

Активных сбоев не обнаружено (`0 ❌`).
