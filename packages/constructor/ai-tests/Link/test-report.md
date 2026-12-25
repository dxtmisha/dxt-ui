# Отчёт о визуальном и функциональном тестировании: `Link` (`D1Link`)

## 1. Исполнительное резюме

- **Цель:** Конструктор [`Link`](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Link) и UI-компонент [`D1Link.vue`](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/Link/D1Link.vue)
- **URL демонстрации:** `http://127.0.0.1:4173/component-link` ([`DemoLinkPage.vue`](file:///Users/tung/Documents/GitHub/dxt-ui/packages/demo/src/pages/components/DemoLinkPage.vue))
- **Дата регресса (после исправлений):** 2026-12-25 23:23 (+07) *(первичный прогон: 2026-12-25 22:53 +07 — `16 ✅ / 4 ⚠️ / 5 ❌`)*
- **Окружение:** macOS (Apple Silicon), темы Light & Dark, направления LTR & RTL, вьюпорты `1920x1080`, `1440x900`, `1024x768`, `768x1024`, `640x900`, `375x812`, `320x568`.
- **Браузерная матрица:**
  - Google Chrome (Blink `159.0.8154.113`, Playwright) — полный прогон (визуал, контраст, `axe-core`, клавиатура, RTL, `prefers-reduced-motion`, `forced-colors`, WCAG 1.4.12).
  - Firefox (Gecko `162.0.1`, Playwright) — кросс-движковые рендер, hover, блокировки, `dynState`, клавиатура, события, мобильный `375x812`.
  - WebKit (`27.2`, Playwright) — кросс-движковые рендер, hover, блокировки, `dynState`, клавиатура, события, мобильный `375x812`.
  - Встроенный браузер агента (`e72aec5f-f70a-442d-8020-663e67dc0c2d`) — живая регрессионная верификация Light/Dark, `Focus Prop`, `role="link"`, клики мышью и DOM по `Readonly + Trailing`, палитры `yellow`/`lime`/`green`.
  - **Примечание:** Проверка в **iOS Simulator** не выполнялась (`xcrun simctl` недоступен в окружении).

### Сводка покрытия (после регресса)

| Показатель | Результат |
| --- | --- |
| Всего проверок | **25** |
| ✅ Пройдено (`Passed`) | **22** |
| ⚠️ Предупреждения (`Warning / Partial`) | **3** |
| ❌ Провалено (`Failed`) | **0** |

Все 5 ранее проваленных кейсов (`TC-VIS-002`, `TC-INT-004`, `TC-A11Y-001`, `TC-A11Y-002`, `TC-A11Y-004`) и предупреждение `TC-LOG-003` устранены и подтверждены повторным кросс-браузерным прогоном.

---

## 2. Базовая матрица результатов

### VIS — Визуальный рендеринг

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | :---: | --- | --- |
| `TC-VIS-001` | Базовый рендеринг, `0`, `-3.14`, `labelId` и слоты (Chrome, Firefox, WebKit `1440x900`) | ✅ | `Anchor Link`, `Action Link`, `0`, `-3.14`, `Custom Label ID` и слоты рендерятся идентично во всех 3 движках | ![TC-VIS-001](./screenshots/TC-VIS-001-chromium-1440x900-basic.png) |
| `TC-VIS-002` | Состояния в Light (`#fff`) и Dark (`#1e293b`) темах | ✅ | `Focus Prop` отображает рамку `2px solid rgba(30, 64, 175, 0.72)` в Light и Dark; `Default` = `7.19:1` / `8.95:1`, `Selected` = `8.33:1` / `5.11:1` (`>= 4.5:1`), `Selected + Disabled` = `rgba(2, 6, 23, 0.36)` / `rgba(248, 250, 252, 0.36)` | ![TC-VIS-002](./screenshots/TC-VIS-002-chromium-states-dark.png) |
| `TC-VIS-003` | Иконки, icon-only и `order` / `pointer-events` | ✅ | `gap: 4px`; ведущая `order: 1`, `pointer-events: none`; завершающая `order: 99999`, `pointer-events: auto` (и `none` при `readonly`); icon-only `24x24px` | ![TC-VIS-003](./screenshots/TC-VIS-003-chromium-icons.png) |
| `TC-VIS-004` | Размеры `XS`..`XL`, `underline` и `:hover` | ✅ | `XS` `12/16px`, `SM` `14/20px`, `MD` `16/24px`, `LG` `16/24px` (`font-weight-medium`), `XL` `22/28px`; `:hover` меняет `text-decoration-line` с `none` на `underline` в 3 движках | ![TC-VIS-004](./screenshots/TC-VIS-004-chromium-sizes.png) |
| `TC-VIS-005` | 24 палитры в Light и Dark темах | ✅ | Все 22 цветные палитры проходят WCAG AA в Light (`yellow` `5.69:1`, `lime` `5.82:1`, `green` `5.91:1`, мин. `5.69:1`) и в Dark (`>= 8.54:1`); литеральные `white`/`black` предназначены для противоположного фона | ![TC-VIS-005](./screenshots/TC-VIS-005-chromium-palettes-light.png) |
| `TC-VIS-006` | RTL-направление (`dir="rtl"`) | ✅ | Ведущая/завершающая иконки симметрично зеркалируются, горизонтального переполнения нет (`1440 === 1440`) | ![TC-VIS-006](./screenshots/TC-VIS-006-chromium-rtl.png) |

### INT — Функциональное поведение и состояния

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | :---: | --- | --- |
| `TC-INT-001` | `click`, `clickLite`, `clickTo` (`/`), `expose` (Chrome, Firefox, WebKit) | ✅ | Срабатывает `clickLite` (`value: "link-value"`), `getValue()`/`getDetail()` возвращают ожидаемый объект, переход по `to="/"` ведёт на `/` | — |
| `TC-INT-002` | Динамические переключения пропсов и откат | ✅ | Классы `--focus`, `--selected`, `--readonly`, `--disabled`, `--underline`, `--size--lg` реактивно добавляются и снимаются в 3 движках | — |
| `TC-INT-003` | Блокировка `Disabled` и `Readonly` для ссылок и кнопок | ✅ | При форсированном клике во всех 3 движках и встроенном браузере `blockedTriggerCount: 0`, переходов нет | — |
| `TC-INT-004` | Клик по `iconTrailing` при `readonly` (`Readonly + Trailing`) | ✅ | Завершающая иконка получила `d1-icon--noPointerEvents`, клики DOM (`{ force: true }`) и `page.mouse.click` полностью заблокированы во всех 3 движках и встроенном браузере (`trailingReadonlyCount: 0`) | ![TC-INT-004](./screenshots/TC-VIS-002-chromium-states.png) |
| `TC-INT-005` | Жизненный цикл (`Unmount Link` / `Mount Link`) | ✅ | Количество `.d1-link` в секции меняется `1 -> 0 -> 1` чисто и без ошибок | — |

### BND — Граничные случаи и безопасность

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | :---: | --- | --- |
| `TC-BND-001` | Пустой `<D1Link />` и минимальный текст `A` | ✅ | Рендерятся без исключений; пустой элемент не нарушает окружающую вёрстку | ![TC-BND-001](./screenshots/TC-BND-002-chromium-boundaries.png) |
| `TC-BND-002` | Длинная строка, неразрывная строка и `240px` контейнер | ✅ | `narrowContainer`: `containerWidth: 240`, `linkWidth: 240`, `textOverflow: ellipsis`, `whiteSpace: nowrap` | ![TC-BND-002](./screenshots/TC-BND-002-chromium-boundaries.png) |
| `TC-BND-003` | Unicode (`Học tiếng Việt / Привет мир`) и emoji (`🚀🔥✨`) | ✅ | Диакритика и emoji отображаются без смещения строки во всех 3 движках | ![TC-BND-003](./screenshots/TC-BND-002-chromium-boundaries.png) |
| `TC-BND-004` | XSS-нагрузка `<img src=x onerror=alert(1)>` | ✅ | `xssImgCount: 0`, текст выведен экранированной строкой, алерты и ошибки отсутствуют | ![TC-BND-004](./screenshots/TC-BND-002-chromium-boundaries.png) |

### RSP — Адаптивность

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | :---: | --- | --- |
| `TC-RSP-001` | Десктоп и планшет (`1920x1080`, `1440x900`, `1024x768`, `768x1024`) | ✅ | `scrollWidth === innerWidth` на каждом шаге матрицы в Chrome | — |
| `TC-RSP-002` | Мобильный и минимальный рефлоу (`375x812` в 3 движках, `320x568` в Chrome) | ✅ | На `375px` (Chrome, Firefox, WebKit) и `320px` (Chrome) `scrollWidth === innerWidth`; длинные ссылки аккуратно усекаются | ![TC-RSP-002](./screenshots/TC-RSP-002-chromium-320x568-boundaries.png) |

### A11Y — Доступность (WCAG 2.2 AA и WAI-ARIA)

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | :---: | --- | --- |
| `TC-A11Y-001` | `axe-core` (Light/Dark) и измерение контраста | ⚠️ | `axeLight: []` (`0` нарушений!); `axeDark`: `0` нарушений на состояниях компонента (`Selected` = `5.11:1`, `Default` = `8.95:1`, `Readonly` = `6.09:1`) и на всех 22 цветных палитрах (`>= 8.54:1`); 1 ожидаемое замечание на демо-примере `Palette: black` на тёмном `#1e293b` (`1.41:1`) | ![TC-A11Y-001](./screenshots/TC-VIS-005-chromium-palettes-dark.png) |
| `TC-A11Y-002` | Роли и ARIA при `disabled`/`readonly` с `href` | ✅ | У `Disabled Link (href)`, `Readonly Link (href)`, `Selected + Disabled`, `Selected + Readonly` в DOM: `href: null`, `role: "link"`, `aria-disabled: "true"`, `tabindex: "-1"` / `"0"` | — |
| `TC-A11Y-003` | Навигация `Tab`, `:focus-visible` и активация `Enter`/`Space` | ✅ | После `Tab` на `Keyboard Focusable Anchor` активно `:focus-visible` с обводкой `2px solid rgba(30, 64, 175, 0.72)`; `Enter` и `Space` на `role="button"` увеличивают `keyboardActivationCount` до `2` | ![TC-A11Y-003](./screenshots/TC-A11Y-002-chromium-tab-focus.png) |
| `TC-A11Y-004` | `prefers-reduced-motion: reduce` и `forced-colors: active` | ✅ | При `reducedMotion: reduce`: `transitionDuration: "0s"`, `transitionProperty: "none"`; при `forcedColors: active`: `Focus Prop` = `dashed`, `Selected` = `solid`, `Selected + Disabled` = `none` | ![TC-A11Y-004](./screenshots/TC-A11Y-002-chromium-forced-colors-states.png) |
| `TC-A11Y-005` | WCAG 1.4.12 (`640px`, интервалы текста) и целевые размеры WCAG 2.5.8 | ⚠️ | Текстовые интервалы 1.4.12 не вызывают переполнения (`640 === 640`), icon-only равен `24x24px`; строчные `Size XS` (`16px`) и `Size SM` (`20px`) подпадают под Inline Exception WCAG 2.5.8 в тексте абзацев | — |

### LOG — Логи, сеть и тестовые наборы

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | :---: | --- | --- |
| `TC-LOG-001` | Консоль, `pageerror`, сеть и `reload()` (Chrome, Firefox, WebKit, встроенный браузер) | ⚠️ | `0` JS-ошибок и `0` упавших сетевых запросов во всех браузерах; Firefox выводит системное предупреждение `Quirks Mode` из-за отсутствия `<!DOCTYPE html>` в `packages/demo/index.html` (обвязка демо, не компонент) | — |
| `TC-LOG-002` | Vitest (`Link.unit`, `LinkDesign`, `LinkInclude`, `Link`, `Link.ssr`) | ✅ | `5/5` файлов, `23/23` тестов пройдены | — |
| `TC-LOG-003` | Storybook (`D1Link.stories.ts`) | ✅ | `8/8` тестов пройдены, `0` предупреждений в `stderr` | — |

---

## 3. Инженерный и UX-аудит

- **Единый стандарт цвета `packages/d1`:** Перевод `D1Link` и ещё 14 файлов дизайн-системы (`color.json`, `Alert`, `AlertLink`, `Badge`, `Button`, `Chip`, `ClockPeriod`, `CollageBar`, `Icon`, `Field`, `FieldMessage`, `Mask`, `Checkbox`, `Switch`) на `{sys.opacity.primary.high}` (`0.92`) / `{sys.opacity.primary.medium}` (`0.72`) и `palette-color: {sys.palette.primaryVariant}` полностью устранил просадку контраста в Light и Dark режимах (`axeLight: 0`, Dark `Selected`: `4.22:1 -> 5.11:1`).
- **Семантика и защита состояний:** `role="link"` на заблокированных `href`/`to` ссылках и двойная блокировка `readonly + iconTrailing` (CSS `pointer-events: none` + `Link.onClick`) работают консистентно в Chrome, Firefox, WebKit и встроенном браузере.
- **Доступность движения и контраста:** `prefers-reduced-motion: reduce` полностью обнуляет переходы (`0s` / `none`), а программный проп `:focus="true"` теперь даёт визуальный фокус-индикатор `2px solid` в Light и Dark без ложной обводки при клике мышью.

---

## 4. Журнал регрессий (все сбои закрыты 2026-12-25)

1. **`TC-INT-004` — Закрыто ✅:** Клик по `iconTrailing` в состоянии `readonly` заблокирован в [`Link.ts`](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Link/Link.ts#L62-L70) (`extraTrailing` + `onClick`), подтверждено в Chrome/Firefox/WebKit и встроенном браузере (`trailingReadonlyCount: 0`).
2. **`TC-A11Y-002` — Закрыто ✅:** В [`Link.ts`](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Link/Link.ts#L104-L115) добавлен `AriaStaticInclude.role('link')`, подтверждено в DOM, Vitest, SSR и Storybook.
3. **`TC-VIS-002` / `TC-A11Y-001` — Закрыто ✅:** В [`D1Link/properties.json`](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/Link/properties.json) и ещё 14 файлах D1 применён стандарт `{sys.opacity.primary.high}` (`0.92`) + `&:focus-visible, &--focus`; `axeLight: []`, Dark `Selected: 5.11:1`.
4. **`TC-A11Y-004` — Закрыто ✅:** В [`Link/style.scss`](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Link/style.scss) добавлен `@include ui.mediaPrefersReducedMotion` (`0s / none`) и скорректирован порядок `forced-colors` состояний.
5. **`TC-LOG-003` — Закрыто ✅:** В [`wikiStyle.ts`](file:///Users/tung/Documents/GitHub/dxt-ui/packages/wiki/src/media/props/wikiStyle.ts) добавлено описание `underline`; `D1Link.stories.ts` (`8/8`) проходит без предупреждений.
