# Отчёт о визуальном и функциональном тестировании: `TextareaAutosize` (`D1TextareaAutosize`)

## 1. Резюме (Executive Summary)

- **Целевой компонент**: `TextareaAutosize` ([packages/constructor/src/constructors/TextareaAutosize](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/TextareaAutosize)) / `D1TextareaAutosize`
- **Демонстрационная страница**: [DemoTextareaAutosizePage.vue](file:///Users/tung/Documents/GitHub/dxt-ui/packages/demo/src/pages/components/DemoTextareaAutosizePage.vue) (`http://localhost:3001/component-textarea-autosize`)
- **Дата и время прогона**: 2026-12-24 21:00 (+07)
- **Окружение**: macOS (ARM64), Node.js v26.15.0, Vite v8.4.4
  - **Встроенный браузер (Baseline)**: `http://localhost:3001/component-textarea-autosize` (Light/LTR)
  - **Chromium (Blink)**: Google Chrome (Playwright `channel: 'chrome'`, нативный CSS `field-sizing: content`), `1440×900`, `768×1024`, `375×812`
  - **WebKit (Safari engine)**: Playwright `webkit-2413` (JS-клон + `ResizeObserver` через `--sys-field-sizing-none: '--YES--'`), `1440×900`, `768×1024`, `375×812`
  - **Firefox (Gecko)**: Playwright `firefox-1589` (`162.0.1`), `1440×900`.
  - **iOS Simulator (Mobile Safari)**: `iPhone 18 Pro` (`iOS 27.3`) — подтверждён рендеринг страницы.
- **Итог покрытия**:
  - **Chromium**: `13 / 13` сценариев пройдено (`0` ошибок).
  - **WebKit**: `12 / 12` применимых сценариев пройдено (`0` ошибок; `TC-VIS-003` выполнялся в Chromium).
  - **Firefox**: ключевые сценарии (`128px → 196px → 128px`, ресайз `200px → 268px`) пройдены (`0` ошибок).
  - **Общий итог матрицы**: `✅ 13 / ⚠️ 0 / ❌ 0`.
- **Доработка демо-страницы**: добавлена интерактивная кнопка `Focus (toFocus)` в секции `Programmatic Expose (getValue, toFocus)` в `DemoTextareaAutosizePage.vue` для проверки нового метода `toFocus()` из коммита `6915ca5ee`.

---

## 2. Матрица результатов (Baseline Matrix)

### VIS — Визуальный рендеринг и соответствие дизайну

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | :---: | --- | --- |
| `TC-VIS-001` | Рост и сжатие высоты в управляемом поле | ✅ | Chromium & WebKit: `hInitial: 128px` → `hGrown: 196px` (после добавления 6 строк) → `hCleared: 128px` (после `Clear`). Baseline: `128px → 148px (6 строк) → 172px (7 строк) → 128px`. | ![TC-VIS-001](./screenshots/TC-VIS-001-basic-chromium.png) |
| `TC-VIS-002` | Шкала высот (`xs..xl`, `auto`) и переключатель `autosize` | ✅ | Chromium & WebKit: класс `--autosize` снимается и возвращается при `Toggle Autosize`; Baseline: `xs/sm/auto: 28px`, `md: 128px`, `lg: 160px`, `xl: 192px`. | — |
| `TC-VIS-003` | Тёмная тема (`.d1-dark`) | ✅ | Chromium: страница в `.d1-dark` рендерится без поломок вёрстки и перекрытий. | ![TC-VIS-003](./screenshots/TC-VIS-003-dark-mode-chromium.png) |

### INT — Функциональное поведение и реальный ввод

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | :---: | --- | --- |
| `TC-INT-001` | Реальный многострочный ввод, `Backspace`, `Cmd+A` и замена | ✅ | Chromium & WebKit: `hTrackedEmpty: 128px` → `hTrackedTyped: 196px` (`L1..Last line`) → `Backspace×5` (`...Last`) → `Cmd+A` + `"Replaced"` (`hTrackedReplaced: 128px`), payload синхронизирован. | — |
| `TC-INT-002` | Блокировка `disabled` и `readonly` | ✅ | Chromium & WebKit: ввод заблокирован, `Blocked Input Count: 0`. | — |
| `TC-INT-003` | Программное API `expose` (`getValue`, `toFocus`) | ✅ | Chromium, WebKit & Baseline: `Focus (toFocus)` переводит фокус на `<textarea>`, `Read getValue()` возвращает актуальное значение. | — |
| `TC-INT-004` | Нативная форма (`required`, `minlength`, Submit, Reset) | ✅ | Chromium & WebKit: валидация и сброс формы сработали (`Submitted: "Valid feedback message"`, `Form Status: Form reset`). | — |
| `TC-INT-005` | Ресайз контейнера (`600px` → `200px`) | ✅ | Chromium & WebKit: при сужении контейнера высота пересчиталась с `128px` до `268px` (идентично в нативном CSS и JS fallback). | ![TC-INT-005](./screenshots/TC-INT-005-resize-200px-chromium.png) |
| `TC-INT-006` | Жизненный цикл (`v-if` монтаж/размонтирование) | ✅ | Chromium & WebKit: `unmountedCount: 0`, `remountedCount: 1` без ошибок. | — |

### BND — Граничные случаи и безопасность

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | :---: | --- | --- |
| `TC-BND-001` | `'0'`, `undefined`, XSS-строка, Unicode и узкий контейнер | ✅ | Chromium & WebKit: `'0'` сохранён, XSS-строка отображена как текст (`hasInjectedImg: false`), Unicode и длинный токен в `240px` корректны. | — |

### RSP — Адаптивность

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | :---: | --- | --- |
| `TC-RSP-001` | Проверка на `1440×900`, `768×1024`, `375×812` | ✅ | Chromium & WebKit: `scrollWidth === innerWidth` на всех трёх разрешениях. | ![TC-RSP-001](./screenshots/TC-RSP-001-mobile-375x812-chromium.png) |

### A11Y — Доступность

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | :---: | --- | --- |
| `TC-A11Y-001` | ARIA-связи и `aria-hidden="true"` у измерительного клона | ✅ | Chromium & WebKit: `aria-labelledby`, `aria-describedby`, `aria-required="true"` на `<textarea>`, `.d1-textareaAutosize__clone` имеет `aria-hidden="true"`. | — |

### LOG — Здоровье runtime и среда

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | :---: | --- | --- |
| `TC-LOG-001` | Ошибки консоли, исключения и сеть | ✅ | Chromium & WebKit: `0` `consoleErrors`, `0` `pageErrors`, `0` `failedRequests`. | — |
| `ENV-MATRIX` | Firefox 162.0.1 & iOS 27.3 Safari | ✅ | Firefox 162.0.1 (`128px → 196px → 128px`, `h200: 268px`, `0` ошибок) и iPhone 18 Pro (iOS 27.3 Safari) подтверждены. | ![iOS-27.3](./screenshots/TC-RSP-002-ios-safari-27.3.png) |

---

## 3. Инженерный и UX-аудит

- Обе стратегии авторазмера — нативный `field-sizing: content` (Chromium/Blink) и измерительный клон + `ResizeObserver` через `--sys-field-sizing-none: '--YES--'` (WebKit) — дали попиксельно идентичный результат (`128px → 196px → 128px` при вводе и `128px → 268px` при сужении контейнера до `200px`).

## 4. Журнал активных сбоев

Активных сбоев не обнаружено (`0 ❌`).
