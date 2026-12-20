# Отчёт визуального и функционального тестирования: Badge (`D1Badge`)

## 1. Краткое резюме

- **Цель тестирования:** `packages/constructor/src/constructors/Badge` (визуальный рендер через `packages/d1/src/components/Ui/Badge/D1Badge.vue`)
- **Демо-страница:** `http://localhost:3001/component-badge` (`packages/demo/src/pages/components/DemoBadgePage.vue`)
- **Ревизия:** `af425be36` (после правок `Badge`, глобальных токенов `@dxtmisha/d1` (`shade 800`, `dark black`, `light white`), `toNumberByMax`, `~selected` и полной пересборки `functional-basic` → `functional` → `constructor` → `d1`)
- **Дата и время повторного прогона:** `2026-12-20T18:11–18:12+07:00`
- **Окружение:** встроенный Chromium-webview (macOS), viewport `1440×900`, светлая тема, `dir="ltr"`.
- **Ограничения окружения:**
  1. Штатный Nitro SSR демо-сервер (`http://localhost:3000/component-badge`) ранее возвращал `HTTP 500` (`connect EPERM 127.0.0.1:51931`) внутри sandbox; живые тесты выполнены на `DemoBadgePage.vue` в режиме Vite SPA (`http://localhost:3001/component-badge`), SSR покрыт `Badge.ssr.test.ts` (2/2 passed).
  2. На демо-странице нет UI-переключателей Dark Mode и RTL, а `webview_browser` Worker не даёт мутировать `document.documentElement` — поэтому тёмная тема и RTL проверены по собранному `packages/d1/dist/styles/Ui/main.css`.
  3. Браузеры Firefox, WebKit и нативный Safari не запускались.
- **Сводка прогона (27 кейсов):**
  - ✅ Пройдено: **22** (`TC-VIS-001`–`007`, `TC-VIS-011`–`013`, `TC-INT-001`–`005`, `TC-BND-001`–`003`, `TC-RSP-001`, `TC-RSP-002`, `TC-A11Y-002`, `TC-A11Y-003`, `TC-LOG-001`)
  - ⚠️ Частично / предупреждение: **2** (`TC-VIS-008`, `TC-A11Y-001` — только `secondary`/`outline` с `palette="white"` на белом фоне в светлой теме)
  - ⏭️ Пропущено (ограничение среды / без UI-переключателей): **3** (`TC-VIS-009`, `TC-VIS-010`, `TC-LOG-002`)
  - ❌ Провалено: **0**

---

## 2. Базовая матрица

### VIS — Визуальный рендеринг и соответствие дизайн-системе

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | --- | --- | --- |
| `TC-VIS-001` | Варианты Types (`primary`, `secondary`, `outline`) | ✅ | Все 3 отрендерены с `32px` зазором между обёртками (`56×56px` на `x: 16, 104, 192`). Оттенок `basic800` даёт высокий контраст: `primary` `6.10:1`, `secondary` `6.03:1`, `outline` `7.21:1`. | ![TC-VIS-001](./screenshots/TC-VIS-001-top-chromium-1440x900.png) |
| `TC-VIS-002` | Точечный режим (`dot`) | ✅ | Все 5 точек `8×8px` (`width === height`), `0` дочерних узлов, `aspect-ratio: 1`. | ![TC-VIS-002](./screenshots/TC-VIS-001-top-chromium-1440x900.png) |
| `TC-VIS-003` | Иконки и комбинация `icon + label` | ✅ | `home`, `Pro`, `Turn & Hide`, `Active Icon`, `Null Icon` рендерятся корректно без перекрытий. | ![TC-VIS-003](./screenshots/TC-VIS-001-top-chromium-1440x900.png) |
| `TC-VIS-004` | Состояния `selected`, `hide`, `hideAuto` | ✅ | `selected` визуально темнее (`primaryVariant: blue-900`). В `style.scss` добавлены `pointer-events: none` для `&--hide, &--hideAuto` и `mediaPrefersReducedMotion`; в `Badge.ts` добавлен `aria-hidden="true"`. | ![TC-VIS-004](./screenshots/TC-VIS-001-top-chromium-1440x900.png) |
| `TC-VIS-005` | Размеры (`sm`, `md`, `lg`, `none`) | ✅ | `sm`: `23.15×20px`, `md`: `33.48×24px`, `lg`: `54.95×28px`, **`none`: `46×24px`** (исправлено — больше не схлопывается до `16px`). | ![TC-VIS-005](./screenshots/TC-VIS-008-palettes-chromium-1440x900.png) |
| `TC-VIS-006` | Перекрытия (`rectangular`, `circular`, `static`) | ✅ | `rectangular`, `circular` и `static` выровнены точно по своим контейнерам. | ![TC-VIS-006](./screenshots/TC-VIS-008-palettes-chromium-1440x900.png) |
| `TC-VIS-007` | 9 позиций `vertical × horizontal` | ✅ | Все 9 точек (`8×8px` на `56×56px`) точно выровнены по целевым углам/центрам. | ![TC-VIS-007](./screenshots/TC-VIS-008-palettes-chromium-1440x900.png) |
| `TC-VIS-008` | Все 24 палитры для `primary`, `secondary`, `outline` (`72` бейджа) | ⚠️ | **23 цветные/нейтральные палитры + `black`** чёткие и контрастные во всех 3 типах. **`primary white`** имеет читаемый тёмный текст `slate-950` (`17.28:1`), но **`secondary white` и `outline white` невидимы** на белом фоне (все оттенки `white-50..950` равны `#fff`, поэтому текст, оттенок фона и обводка белые). | ![TC-VIS-008](./screenshots/TC-VIS-008-palettes-chromium-1440x900.png) |
| `TC-VIS-009` | Тёмная тема (`.d1-dark`) | ⏭️ | Нет UI-переключателя темы на демо-странице. По проверке собранного `packages/d1/dist/styles/Ui/main.css`: **24/24** палитры `≥ 4.5:1` (`black` исправлен с `1.02:1` → `16.49:1` через `--d1-sys-palette-onPrimary: var(--d1-ref-palette-slate-50)`). | — |
| `TC-VIS-010` | RTL-режим (`dir="rtl"`) | ⏭️ | Нет UI-переключателя RTL на демо-странице. В CSS используются логические `inset-inline-start` / `inset-inline-end`. | — |
| `TC-VIS-011` | Составные интеграции (`D1Avatar` + `BadgeInclude`) | ✅ | `AR` (dot), `SL` (`5` red), `ZB` (`0`) рендерятся корректно. | ![TC-VIS-011](./screenshots/TC-VIS-008-palettes-chromium-1440x900.png) |
| `TC-VIS-012` | Режим `Blur` (`d1-badge--blur`) | ✅ | По умолчанию в демо `Blur: true` (`d1-badge--blur` на всех 3 типах). Клик `Disable Blur` чисто переключает в `Blur: false` и снимает класс; `Enable Blur` возвращает обратно. | ![TC-VIS-012](./screenshots/TC-VIS-012-blur-skeleton-on-chromium-1440x900.png) |
| `TC-VIS-013` | Режим `Skeleton` (`is-skeleton`) | ✅ | При `Skeleton: true` отображаются 5 плейсхолдеров (4 пилюли + 1 точка). Клик `Disable Skeleton` переключает в `Skeleton: false` и показывает все 5 бейджей (`8`, `New`, `2`, `Pro`, dot). | ![TC-VIS-013](./screenshots/TC-VIS-013-blur-skeleton-off-chromium-1440x900.png) |

### INT — Функциональное поведение и интерактивные состояния

| ID | Сценарий | Статус | Фактический результат |
| --- | --- | --- | --- |
| `TC-INT-001` | Реактивный счётчик (`0 -> 25 -> 99+ -> 0`) | ✅ | Подтверждено первичным прогоном + юнит-тестами (`vitest` `1103/1103` файлов, `11615/11615` тестов). |
| `TC-INT-002` | Переключение `iconTurn`, `iconHide`, `selected` | ✅ | Переключаются без ошибок. |
| `TC-INT-003` | Переключение `hide` и `pointer-events: none` | ✅ | Исправлено в `style.scss` (`pointer-events: none` на `&--hide, &--hideAuto`) и `Badge.ts` (`aria-hidden="true"`). |
| `TC-INT-004` | Жизненный цикл mount/unmount | ✅ | Корректно монтируется и размонтируется без ошибок консоли. |
| `TC-INT-005` | Переключатели `Blur` и `Skeleton` | ✅ | Оба интерактивных переключателя проверены в браузере и работают чисто. |

### A11Y — Доступность (WCAG 2.2 AA & WAI-ARIA)

| ID | Сценарий | Статус | Фактический результат |
| --- | --- | --- | --- |
| `TC-A11Y-001` | Контрастность текста (WCAG 1.4.3 ≥ 4.5:1) | ⚠️ | По `main.css` при `opacity: 0.92`: **24/24** `primary` палитры в светлой теме `≥ 4.5:1` (`blue`: `6.10:1`, `white`: `17.28:1`), **24/24** в тёмной теме `≥ 4.5:1` (`black`: `16.49:1`). В браузере **визуально невидимы** только `secondary white` и `outline white` на белом фоне. |
| `TC-A11Y-002` | `aria-label` на корневом `<span>` | ✅ | Исправлено: `Badge.ts` задаёт `role="img"` по умолчанию при непустом `ariaLabel`; явный `role="status"` имеет приоритет в `BadgeDesign.tsx`. Покрыто `BadgeDesign.test.ts` и `Badge.unit.test.ts`. |
| `TC-A11Y-003` | Доступность скрытых бейджей (`hide` / `hideAuto`) | ✅ | Исправлено: `aria-hidden="true"` и `pointer-events: none`. |

### LOG — Консоль, сеть и регрессия

| ID | Сценарий | Статус | Фактический результат |
| --- | --- | --- | --- |
| `TC-LOG-001` | Консоль и сеть (`http://localhost:3001/component-badge`) | ✅ | `0` ошибок консоли, `0` запросов со статусом `>= 400` (из `50` запросов). |
| `TC-LOG-002` | Живой SSR Nitro (порт `3000`) | ⏭️ | Ограничение loopback в sandbox; SSR проверен `Badge.ssr.test.ts` (2/2 passed). |

---

## 3. Оставшееся визуальное замечание

- **`TC-VIS-008` / `TC-A11Y-001` (`palette="white"` для `secondary` и `outline` в светлой теме):** в `packages/d1/src/media/tokens/ref/palette.json` все оттенки `white-50..950` равны `#fff`. Переопределение `--d1-sys-palette-onPrimary` в `packages/d1/src/media/tokens/palette.json` исправило **`primary white`** (`17.28:1`), но `secondary` и `outline` берут цвет текста/фона/бордера из `--d1-palette-basic800` (`white-800`), поэтому на белом фоне они остаются невидимыми.

*(Регрессионные проверки после всех правок: `functional-basic`, `functional`, `constructor`, `d1` пересобраны с кодом `0`; `vitest run packages/functional-basic packages/constructor` — `1103` файла / `11615` тестов passed.)*
