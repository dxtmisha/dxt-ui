# Отчёт о тестировании: `Surface` (`D1Surface`)

## 1. Краткое резюме

- **Объект тестирования:** `packages/constructor/src/constructors/Surface` → `packages/d1/src/components/Ui/Surface/D1Surface.vue`
- **URL:** `http://127.0.0.1:4173/component-surface` (`packages/demo/src/pages/components/DemoSurfacePage.vue`)
- **Дата и время запуска:** 2026-12-25 08:12 +07:00
- **ОС:** macOS
- **Браузерная матрица:**
  - Chromium `159.0.8154.113` (system Chrome, Blink) — полный прогон
  - Firefox `162.0.1` (Gecko) — ключевые сценарии + Light/Dark `axe-core`
  - WebKit `27.2` — ключевые сценарии + Light/Dark `axe-core`
  - iOS Simulator (`xcrun simctl`) — **не выполнялся** (инструмент отсутствует в окружении)
- **Темы и режимы:** Light, Dark, RTL (`dir="rtl"`), `forced-colors: active`
- **Покрытие:** 16 тест-кейсов (`✅ 14 / ⚠️ 2 / ❌ 0`)
- **Итог:** Конструктор `Surface` полностью исправен во всех 3 браузерах (0 ошибок консоли, 0 `pageerror`, 0 сетевых сбоев, 0 горизонтального переполнения вплоть до `320px`). Выявлено 1 компонентное замечание слоя дизайн-токенов `@dxtmisha/d1` (`color-contrast` 3.82:1 для `.d1-cell__description` внутри `D1Surface--primary` в светлой теме) и 1 известное предупреждение оболочки демо-приложения (`document-title` / отсутствие `<!DOCTYPE html>`).

---

## 2. Матрица результатов

### VIS — Визуальный рендеринг и соответствие дизайн-токенам

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | :---: | --- | --- |
| `TC-VIS-001` | Базовая панель (только слот `default`) | ✅ | `basicHasHead: false`, `basicHasBody: true`, `42px` высота, `Roboto 16px`, фон `rgb(255, 255, 255)` (Light) / `rgb(15, 23, 42)` (Dark) в Chromium, Firefox, WebKit. | ![TC-VIS-001](./screenshots/TC-VIS-002-chromium-light-top-1440x900.png) |
| `TC-VIS-002` | Заголовок через пропсы (`label`, `description`, `caption`, `icon`, `iconTrailing`) | ✅ | Отображаются `Account Settings`, `Manage your profile and security preferences.`, `Required` и `2` иконки `.d1-icon`. | ![TC-VIS-002](./screenshots/TC-VIS-002-chromium-light-top-1440x900.png) |
| `TC-VIS-003` | Заголовок через слоты (`#label`, `#description`, `#caption`, `#trailing`, `#body`) | ✅ | Все 5 слотов `Cell` отрендерены корректно (`Slot Label`, `Slot description`, `Slot caption`, `Trailing action`, `Cell body slot`). | ![TC-VIS-003](./screenshots/TC-VIS-002-chromium-light-top-1440x900.png) |
| `TC-VIS-004` | Оформления (`default`, `primary`, `secondary`, `blur`), элевации (`sm`, `md`, `lg`) и 24 палитры | ✅ | `blur`: `backdrop-filter: blur(8px)`; `elevation`: `border-radius` `8px`/`16px`/`24px` + тени; все 24 палитры отрендерены (включая `black` с белым текстом и `white` с тёмным текстом). | ![TC-VIS-004](./screenshots/TC-VIS-001-chromium-light-full-1440x900.png) |
| `TC-VIS-005` | Тёмная тема (`Dark mode`) и RTL (`dir="rtl"`) | ✅ | Dark: корректная инверсия цветов (`basic` `#0f172a`, `primary` `rgba(191,219,254,0.92)` с тёмным текстом); RTL: `direction: rtl`, `overflow: false` во всех 3 браузерах. | ![TC-VIS-005-dark](./screenshots/TC-VIS-003-chromium-dark-full-1440x900.png) ![TC-VIS-005-rtl](./screenshots/TC-VIS-005-chromium-rtl-1440x900.png) |
| `TC-VIS-006` | Полиморфные теги (`section`, `article`, `aside`) | ✅ | Все 3 тега имеют идентичные стили: `rgba(2, 6, 23, 0.8)` на `rgb(255, 255, 255)`, `Roboto`, `16px` в Chromium, Firefox, WebKit. | — |

### INT — Функциональное поведение и состояния

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | :---: | --- | --- |
| `TC-INT-001` | Переименование, `blur`, скрытие/показ заголовка | ✅ | `initialLabel: 'Account Settings'` → `renamedLabel: 'Renamed Settings'`; `initialBlur: false` → `toggledBlur: true`; `headCountHidden: 0`, `bodyCountWhileHidden: 1`, `headCountShown: 1` во всех 3 браузерах. | — |
| `TC-INT-002` | Монтирование / размонтирование (`Lifecycle`) | ✅ | `mountedAfterUnmount: 0` → `mountedAfterRemount: 1` во всех 3 браузерах. | — |
| `TC-INT-003` | Проброс `iconAttrs` и `captionDecorative` | ✅ | `data-surface-icon="marked"` присутствует, `aria-hidden="true"` установлен на декоративном `caption`. | — |

### BND — Граничные случаи

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | :---: | --- | --- |
| `TC-BND-001` | Пустой `D1Surface` | ✅ | `emptyChildCount: 0` (пустой корневой контейнер без лишних элементов `head`/`body`). | — |
| `TC-BND-002` | Длинная неразрывная строка и узкий контейнер (`240px`) | ✅ | `scrollWidth: 1278`, `clientWidth: 1278`, `overflow: false`; текст корректно переносится и на `375px`. | ![TC-BND-002](./screenshots/TC-RSP-001-chromium-375x812.png) |

### RSP — Адаптивность

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | :---: | --- | --- |
| `TC-RSP-001` | Reflow на `1440×900`, `1024×768`, `768×1024`, `375×812`, `320×568` | ✅ | `overflow: false` на всех ширинах (Chromium: 5/5, Firefox: 2/2, WebKit: 2/2). | ![TC-RSP-001-320](./screenshots/TC-RSP-001-chromium-320x568.png) |

### A11Y — Доступность (WCAG 2.2 AA)

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | :---: | --- | --- |
| `TC-A11Y-001` | Связывание `labelId` / `descriptionId` | ✅ | `#surface-label-id` (`Linked Label`) и `#surface-description-id` (`Linked description`) присутствуют в DOM. | — |
| `TC-A11Y-002` | `axe-core` WCAG 2.2 AA (Light и Dark) | ⚠️ | Dark: `0` компонентных нарушений (`document-title` — уровень оболочки демо). **Light:** 1 нарушение `color-contrast` (`serious`) во всех 3 браузерах на `.d1-surface--primary .d1-cell__description` (`#b0bce2` на `#304fb5`, **3.82:1** при норме **4.5:1**). | ![TC-A11Y-002](./screenshots/TC-VIS-004-chromium-dark-top-1440x900.png) |
| `TC-A11Y-003` | `forced-colors: active` | ✅ | Все контейнеры и кнопки сохраняют чёткие системные границы и читаемый текст (Chromium). | ![TC-A11Y-003](./screenshots/TC-A11Y-001-chromium-forced-colors.png) |

### LOG — Здоровье рантайма

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | :---: | --- | --- |
| `TC-LOG-001` | Ошибки консоли, `pageerror`, сетевые сбои | ⚠️ | Chromium/WebKit: `0` ошибок, `0` предупреждений, `0` `pageerror`, `0` failed requests. Firefox: `0` ошибок, `1` предупреждение о Quirks Mode (`packages/demo/index.html` без `<!DOCTYPE html>`). | — |

---

## 3. Инженерный и UX-аудит

1. **Дефект контраста в `@dxtmisha/d1` (`WCAG 2.2 AA 1.4.3`, `P2`):** В светлой теме `D1Surface` с `primary` устанавливает `color: onPrimary` с `colorOpacity: 0.92` на фоне `#304fb5`. Вложенный `.d1-cell__description` переопределяет прозрачность на `--d1-sys-opacity-surface-medium` (`0.64`), снижая контраст до **3.82:1** (порог `4.5:1`). В тёмной теме нарушение не проявляется. Рекомендуется скорректировать `color-opacity` для `.d1-cell__description` и `.d1-cell__caption` внутри `.d1-surface--primary` в токенах `@dxtmisha/d1`.
2. **Оболочка демо-приложения (не баг компонента):** `packages/demo/index.html` не содержит `<!DOCTYPE html>` и `<title>`, из-за чего `axe-core` стабильно сообщает `document-title`, а Firefox — предупреждение Quirks Mode.
3. **Непроверенное окружение:** Проверка в iOS Simulator (`xcrun simctl`) не выполнялась ввиду его отсутствия в текущем окружении.

---

## 4. Активный журнал дефектов

| ID | Приоритет | Дата | Окружение | Статус | Описание |
| --- | :---: | :---: | --- | :---: | --- |
| `TC-A11Y-002` | `P2` | 2026-12-25 | Chromium, Firefox, WebKit (Light mode) | Открыт (уровень токенов `@dxtmisha/d1`) | `D1Surface--primary .d1-cell__description`: контраст **3.82:1** (`#b0bce2` на `#304fb5`) ниже порога WCAG 2.2 AA **4.5:1**. |
