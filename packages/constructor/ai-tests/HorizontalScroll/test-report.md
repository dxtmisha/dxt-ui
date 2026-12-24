# Отчёт о визуальном и функциональном тестировании: `HorizontalScroll` (`D1HorizontalScroll`)

## 1. Резюме (Executive Summary)

- **Целевой компонент**: `HorizontalScroll` ([packages/constructor/src/constructors/HorizontalScroll](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/HorizontalScroll)) / `D1HorizontalScroll`
- **Демонстрационная страница**: [DemoHorizontalScrollPage.vue](file:///Users/tung/Documents/GitHub/dxt-ui/packages/demo/src/pages/components/DemoHorizontalScrollPage.vue) (`http://localhost:3001/component-horizontal-scroll`)
- **Дата и время прогона**: 2026-12-24 20:50 (+07)
- **Окружение**: macOS (ARM64), Node.js v26.15.0, Vite v8.4.4
  - **Встроенный браузер (Baseline)**: `http://localhost:3001/component-horizontal-scroll` (`943×777`, Light/LTR)
  - **Chromium (Blink)**: Google Chrome (Playwright `channel: 'chrome'`), `1440×900`, `768×1024`, `375×812`
  - **WebKit (Safari engine)**: Playwright `webkit-2413`, `1440×900`, `768×1024`, `375×812`
  - **Firefox (Gecko)**: Playwright `firefox-1589` (`162.0.1`), `1440×900`.
  - **iOS Simulator (Mobile Safari)**: `iPhone 18 Pro` (`iOS 27.3`) — страница открыта, но скриншот зафиксирован во время начальной гидратации Vite (`⚠️ 1`).
- **Итог покрытия**:
  - **Chromium**: `12 / 12` сценариев пройдено (`0` ошибок).
  - **WebKit**: `11 / 11` применимых сценариев пройдено (`0` ошибок; `TC-VIS-003` выполнялся в Chromium).
  - **Firefox**: ключевые сценарии (`overflowX: auto`, `basicScrollLeft: 480`, `exposeScrollLeft: 1238`, `hasDivReadout: true`) пройдены (`0` ошибок).
  - **Общий итог матрицы**: `✅ 12 / ⚠️ 1 / ❌ 0` (`⚠️ 1` — скриншот iOS Simulator до завершения загрузки бандла).

---

## 2. Матрица результатов (Baseline Matrix)

### VIS — Визуальный рендеринг и соответствие дизайну

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | :---: | --- | --- |
| `TC-VIS-001` | Базовый рендеринг и выбранный элемент | ✅ | Chromium & WebKit: `display: grid`, `grid-auto-flow: column`, `overflow-x: auto`, `scrollWidth: 1760 > clientWidth: 1280`, автопрокрутка при монтировании `scrollLeft: 480`, `.d1-horizontalScroll__item--selected` найден. | ![TC-VIS-001](./screenshots/TC-VIS-001-basic-chromium.png) |
| `TC-VIS-002` | Варианты `align` и `bleed` (`true` vs `false`) | ✅ | Chromium & WebKit: классы `--align--left`, `--align--center`, `--align--right`, `--align--block` и `--bleed` применены корректно; `hs-bleed-false` имеет отступы по 16px с краёв относительно `hs-bleed-true`. | — |
| `TC-VIS-003` | Тёмная тема (`.d1-dark`) | ✅ | Chromium: корректная адаптация границ, кнопок и фокус-кольца в `.d1-dark`. | ![TC-VIS-003](./screenshots/TC-VIS-003-dark-mode-chromium.png) |

### INT — Функциональное поведение

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | :---: | --- | --- |
| `TC-INT-001` | Автопрокрутка и `expose.toSelected()` | ✅ | Chromium (`scrollLeft: 1236`), WebKit (`scrollLeft: 1240`), Baseline (`scrollLeft: 1609`): `Selected #11` плавно прокручивается в область видимости. | ![TC-INT-001](./screenshots/TC-INT-001-to-selected-chromium.png) |
| `TC-INT-002` | Публичное API `expose.getElement()` | ✅ | Chromium, WebKit, Baseline: отображён `DIV (scrollLeft=..., scrollWidth=...)`. | — |
| `TC-INT-003` | Полиморфные теги (`section`, `nav`, `ul`) | ✅ | Chromium & WebKit: корневые теги `SECTION`, `NAV`, `UL` соответствуют `props.tag`. | — |
| `TC-INT-004` | Жизненный цикл (`v-if` монтаж/размонтирование) | ✅ | Chromium, WebKit, Baseline: `unmountedCount: 0`, `remountedCount: 1`. | — |

### BND — Граничные случаи

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | :---: | --- | --- |
| `TC-BND-001` | Пустой слот (`hs-empty`) | ✅ | Chromium & WebKit: рендерится без ошибок. | — |
| `TC-BND-002` | Узкий контейнер (`260px`), длинный токен и Unicode | ✅ | Chromium & WebKit: `narrowClientWidth: 226 <= 260`, внутренний скролл `scrollWidth: 824` без переполнения страницы. | — |

### RSP — Адаптивность

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | :---: | --- | --- |
| `TC-RSP-001` | Проверка на `1440×900`, `768×1024`, `375×812` | ✅ | Chromium & WebKit: `scrollWidth === innerWidth` на всех трёх разрешениях. | ![TC-RSP-001](./screenshots/TC-RSP-001-mobile-375x812-chromium.png) |

### A11Y — Доступность

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | :---: | --- | --- |
| `TC-A11Y-001` | ARIA-атрибуты и фокус (`hs-a11y`) | ✅ | Chromium & WebKit: `role="region"`, `aria-label="Featured items rail"`, `tabindex="0"` применены; фокус-кольцо отображается. | — |

### LOG — Здоровье runtime и среда

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | :---: | --- | --- |
| `TC-LOG-001` | Ошибки консоли, исключения и сеть | ✅ | Chromium & WebKit: `0` `consoleErrors`, `0` `pageErrors`, `0` `failedRequests`. | — |
| `ENV-MATRIX` | Firefox 162.0.1 & iOS 27.3 Safari | ⚠️ | Firefox 162.0.1 пройден (`basicScrollLeft: 480`, `exposeScrollLeft: 1238`, `0` ошибок); iOS 27.3 Safari скриншот снят до завершения гидратации Vite. | — |

---

## 3. Инженерный и UX-аудит

- Поведение `HorizontalScroll` стабильно и идентично в Chromium (Blink) и WebKit (Safari engine): CSS Grid-раскладка, `bleed`-отступы, `align`-модификаторы, полиморфные теги и `toSelected()` работают корректно.

## 4. Журнал активных сбоев

Активных сбоев не обнаружено (`0 ❌`).
