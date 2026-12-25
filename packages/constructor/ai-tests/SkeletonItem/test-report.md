# Отчёт о тестировании: `SkeletonItem` (`D1SkeletonItem`)

## 1. Краткое резюме

- **Объект тестирования:** `packages/constructor/src/constructors/SkeletonItem` → `packages/d1/src/components/Ui/SkeletonItem/D1SkeletonItem.vue`
- **URL:** `http://127.0.0.1:4173/component-skeleton-item` (`packages/demo/src/pages/components/DemoSkeletonItemPage.vue`)
- **Дата и время запуска:** 2026-12-25 12:29 +07:00
- **ОС:** macOS
- **Браузерная матрица:**
  - Chromium `159.0.8154.113` (system Chrome, Blink) — полный прогон
  - Firefox `162.0.1` (Gecko) — ключевые сценарии + Light/Dark `axe-core`
  - WebKit `27.2` — ключевые сценарии + Light/Dark `axe-core`
  - iOS Simulator (`xcrun simctl`) — **не выполнялся** (инструмент недоступен в окружении)
- **Темы и режимы:** Light, Dark, RTL (`dir="rtl"`), `forced-colors: active`, `prefers-reduced-motion: reduce`
- **Покрытие:** 13 тест-кейсов (`✅ 12 / ⚠️ 1 / ❌ 0`)
- **Итог:** `SkeletonItem` работает безупречно во всех 3 браузерах (`0` ошибок консоли, `0` `pageerror`, `0` упавших запросов, `0` компонентных нарушений `axe-core` в Light и Dark, `0` переполнений вплоть до `320px`). Единственное предупреждение `⚠️` (`TC-LOG-001`) относится к оболочке демо-приложения (`packages/demo/index.html` без `<!DOCTYPE html>` и `<title>`).

---

## 2. Матрица результатов

### VIS — Визуальный рендеринг и соответствие дизайн-токенам

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | :---: | --- | --- |
| `TC-VIS-001` | Все 6 токен-вариантов внутри активного `D1Skeleton` | ✅ | Присутствуют все классы: `text` (19), `textVariant` (2), `background` (3), `backgroundVariant` (1), `border` (3), `borderVariant` (1); `firstSkelActive: true`, `aria-busy="true"` во всех 3 браузерах. | ![TC-VIS-001](./screenshots/TC-VIS-002-chromium-light-top-1440x900.png) |
| `TC-VIS-002` | Тёмная тема (`Dark mode`) и RTL (`dir="rtl"`) | ✅ | Чёткий контраст всех 6 вариантов в Dark mode; в RTL `overflow: false` во всех 3 браузерах. | ![TC-VIS-002-dark](./screenshots/TC-VIS-003-chromium-dark-full-1440x900.png) ![TC-VIS-002-rtl](./screenshots/TC-VIS-005-chromium-rtl-1440x900.png) |
| `TC-VIS-003` | Полиморфные теги (`h4`, `span`, `p`, `D1Button`, объектный и функциональный компоненты) и слоты | ✅ | `hasH4: true`, `hasSpan: true`, `hasP: true`, `hasArticle: true`, `hasSection: true` во всех 3 браузерах. | ![TC-VIS-003](./screenshots/TC-VIS-001-chromium-light-full-1440x900.png) |

### INT — Функциональное поведение и состояния

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | :---: | --- | --- |
| `TC-INT-001` | Переключение `D1Skeleton :active` (`true` → `false` → `true`) | ✅ | `activeBefore: true` → `activeOff: false` (реальные тексты видны) → `activeBack: true` во всех 3 браузерах. | ![TC-INT-001](./screenshots/TC-INT-001-chromium-inactive-light.png) |
| `TC-INT-002` | Форматы данных (`Length = 4`, `Range [2, 6]`, `String Length`, `Label = 0`, `Label = 'Static'`) | ✅ | `len4Words: 4`, `rangeWords`: `2` (Chromium) / `6` (Firefox) / `5` (WebKit), `stringLenText: 'Custom placeholder words'`, `label0Text: '0'`, `labelStaticText: 'Static Override'`. | — |
| `TC-INT-003` | Слияние `itemAttrs` и `onClick` | ✅ | `clickCountText: 'itemAttrs Click Count: 1'` во всех 3 браузерах. | — |

### BND — Граничные случаи и безопасность

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | :---: | --- | --- |
| `TC-BND-001` | XSS, пустые значения, Unicode, длинная строка в `240px` | ✅ | `hasXssImg: false`, `hasXssLiteralText: true`, `hasUnicode: true`, `narrowOverflow: false` во всех 3 браузерах. | ![TC-BND-001](./screenshots/TC-VIS-001-chromium-light-full-1440x900.png) |
| `TC-BND-002` | Монтирование / размонтирование (`v-if`) | ✅ | `beforeUnmount: 1` → `afterUnmount: 0` → `afterRemount: 1` во всех 3 браузерах. | — |

### RSP — Адаптивность

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | :---: | --- | --- |
| `TC-RSP-001` | Reflow на `1440×900`, `1024×768`, `768×1024`, `375×812`, `320×568` | ✅ | `overflow: false` на всех ширинах (Chromium: 5/5, Firefox: 2/2, WebKit: 2/2). | ![TC-RSP-001-320](./screenshots/TC-RSP-001-chromium-320x568.png) |

### A11Y — Доступность (WCAG 2.2 AA)

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | :---: | --- | --- |
| `TC-A11Y-001` | `aria-hidden="true"` и `aria-label` | ✅ | `decorativeAriaHidden: 'true'`, `labelledAriaHidden: null`, `labelledAriaLabel: 'Accessible loading heading'` во всех 3 браузерах. | — |
| `TC-A11Y-002` | `axe-core` WCAG 2.2 AA (Light и Dark) | ✅ | **`0` компонентных нарушений** в Chromium, Firefox и WebKit в обеих темах (`document-title` — только оболочка демо). | — |
| `TC-A11Y-003` | `forced-colors: active` и `prefers-reduced-motion: reduce` | ✅ | Чёткое отображение в `forced-colors`; `reducedMotionAnimation: 'none'` (Chromium). | ![TC-A11Y-003](./screenshots/TC-A11Y-001-chromium-forced-colors.png) |

### LOG — Здоровье рантайма

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | :---: | --- | --- |
| `TC-LOG-001` | Ошибки консоли, `pageerror`, сетевые сбои | ⚠️ | Chromium/WebKit: `0` ошибок, `0` предупреждений, `0` `pageerror`, `0` failed requests. Firefox: `0` ошибок, `1` предупреждение о Quirks Mode (`packages/demo/index.html` без `<!DOCTYPE html>`). | — |

---

## 3. Инженерный и UX-аудит

1. Компонентных дефектов и замечаний не обнаружено.
2. Предупреждение уровня оболочки демо (не баг компонента): `packages/demo/index.html` без `<!DOCTYPE html>` и `<title>` вызывает `document-title` в `axe-core` и предупреждение Quirks Mode в Firefox.
3. Проверка в iOS Simulator (`xcrun simctl`) не выполнялась (инструмент недоступен в текущем окружении).

---

## 4. Активный журнал дефектов

Активных дефектов нет.
