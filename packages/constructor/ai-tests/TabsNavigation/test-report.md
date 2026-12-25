# Отчёт о тестировании: `TabsNavigation` (`D1TabsNavigation`)

## 1. Краткое резюме

- **Объект тестирования:** `packages/constructor/src/constructors/TabsNavigation` → `packages/d1/src/components/Ui/TabsNavigation/D1TabsNavigation.vue`, смежный конструктор `TabItem` (`packages/constructor/src/constructors/TabItem` → `D1TabItem.vue`), а также `D1SegmentControl` на `/component-segment-control`
- **URL:** `http://127.0.0.1:4173/component-tabs-navigation` (`packages/demo/src/pages/components/DemoTabsNavigationPage.vue`)
- **Дата и время запуска:** 2026-12-25 14:27 +07:00 *(полный регресс код-ревью и визуального тестирования после всех фиксов `TabItem` / `TabsNavigationIndicator` / демо)*
- **ОС:** macOS
- **Браузерная матрица:**
  - Встроенный интерактивный браузер (Chromium) — живая проверка `1440×900` Light/Dark, геометрии слотов и кликов без ошибок консоли
  - Chromium `159.0.8154.113` (system Chrome, Blink) — полный прогон + `Slotted segment control`
  - Firefox `162.0.1` (Gecko) — ключевые сценарии + Light/Dark `axe-core` + клавиатура LTR/RTL + RTL `320×568`
  - WebKit `27.2` — ключевые сценарии + Light/Dark `axe-core` + клавиатура LTR/RTL + RTL `320×568`
  - iOS Simulator (`xcrun simctl`) — **не выполнялся** (инструмент недоступен в окружении)
- **Темы и режимы:** Light, Dark, настоящий глобальный RTL (`Direction: RTL` + SPA-перемонтирование на `1440×900` и `320×568`), `forced-colors: active`, `prefers-reduced-motion: reduce`
- **Покрытие:** 16 тест-кейсов (`✅ 14 / ⚠️ 2 / ❌ 0`)
- **Итог:** Все исправляемые замечания из предыдущего аудита устранены и подтверждены во всех 3 браузерах (Chromium `159.0.8154.113`, Firefox `162.0.1`, WebKit `27.2`):
  1. `TabItem` + `badge` (`WCAG 2.5.3`): `aria-labelledby` объединяет `labelId` и `badgeId`, а `TabItemDesign` вставляет разделительный пробел между `.d1-tabItem__label` и `.d1-tabItem__badge` в DOM (без визуального влияния на flex-контейнер) — `0` нарушений `label-content-name-mismatch` и на `/component-tabs-navigation`, и на `/component-segment-control`.
  2. `DemoTabsNavigationPage.vue` (`boundaryTabs`): элементам `empty` и `whitespace` добавлен `aria-label` — `0` нарушений `button-name`.
  3. `TabsNavigationIndicator.getInitialScrollLeft`: учтён inline-start `bleed`-отступ (`paddingLeft` / `paddingRight`), поэтому `Boundary tabs` (`24px`, RTL `320×568`) стартуют с `visibleWithinNav: true` (`scrollLeft: 1` в Chromium, `0` в Firefox и WebKit) вместо `-24`.
  4. Все `aria-required-children` и `aria-prohibited-attr` равны `0`; единственные оставшиеся `⚠️` относятся исключительно к внешней HTML-оболочке `packages/demo/index.html` (`document-title` в `axe-core` и Quirks Mode в Firefox).

---

## 2. Матрица результатов

### VIS — Визуальный рендеринг и соответствие дизайн-токенам

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | :---: | --- | --- |
| `TC-VIS-001` | Базовый рендеринг (`divider`, `disabled`, иконки, `badge`) | ✅ | `navCount: 11`, `hasDividerClass: true`, `dividerBorderBottom: 1px`, `afterWidth: 1280px`, бейдж `4` и неактивное состояние `Disabled` во всех 3 браузерах. | ![TC-VIS-001](./screenshots/TC-VIS-002-chromium-light-top-1440x900.png) |
| `TC-VIS-002` | Тёмная тема (`Dark mode`) и скелетон (`D1Skeleton`) | ✅ | Корректная инверсия цветов в Dark mode; `skeletonActive: true` превращает вкладки в скелетон-блоки без потери геометрии. | ![TC-VIS-002-dark](./screenshots/TC-VIS-003-chromium-dark-full-1440x900.png) ![TC-VIS-002-skel](./screenshots/TC-INT-001-chromium-skeleton.png) |
| `TC-VIS-003` | RTL (`Direction: RTL` + SPA-перемонтирование на `1440×900` и `320×568`) | ✅ | `overflow: false`, `computedDir: rtl`, `afterWidth: 1280px` (`1440×900`) и `629px` (`320×568`) во всех 3 браузерах. Все выбранные вкладки во всех 11 навигациях на `1440px` и `320px` видны (`visibleWithinNav: true`), включая `Boundary tabs` (`empty`, `24px`): `scrollLeft: 0` в Firefox/WebKit (`selectedRightToNavRight: 12`) и `scrollLeft: 1` в Chromium (`selectedLeftInNav: 221`, `selectedRightToNavRight: 13`, без сдвига в `-24`). | ![TC-VIS-003](./screenshots/TC-VIS-005-chromium-rtl-1440x900.png) |

### INT — Функциональное поведение, клавиатура и анимация

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | :---: | --- | --- |
| `TC-INT-001` | Клики, блокировка `disabled`, `Clear Selection`, `model-selected`, `Divider`, `Long Labels` | ✅ | `afterReports: 'Selected Basic: reports'`, `afterDisabled: 'Selected Basic: reports'`, `modelSelectedText: 'settings'`, `afterClear: 'undefined'`, `hasDividerOff: false`, `longTabCount: 14` во всех 3 браузерах. | ![TC-INT-001](./screenshots/TC-VIS-001-chromium-light-full-1440x900.png) |
| `TC-INT-002` | Кастомные ключи (`0`) и `Record` | ✅ | `customZeroSelected: 'Selected Custom Key: 0'`, `recordGammaSelected: 'Selected Record Key: gamma'` во всех 3 браузерах. | — |
| `TC-INT-003` | Горизонтальный скролл (`align`, `bleed`, `tab-10`) | ✅ | `selected: "tab-10"`, `align: "block"`, `bleed: false` применены во всех 3 браузерах. | — |
| `TC-INT-004` | Слоты `#leading` / `#trailing` (вне `role="tablist"`), `tag="span"`, `itemAttrs` | ✅ | Во всех 3 браузерах: `rootHasRole: false`, `rootHasAriaLabel: false`, `tablistIsChildOfRoot: true`, `prevOutsideTablist: true`, `allTablistChildrenAreTabs: true`, `tagName: 'span'`, `dataCustomTab: 'yes'`; `Next` → `'settings'`, `Prev` → `'overview'`; `Tab` от `Prev` переводит `:focus-visible` (`outlineStyle: solid`, `outlineWidth: 4px`) на `tablist`, `ArrowRight` + `Enter` выбирает `'analytics'`. Для `D1SegmentControl` слотовый и badge-варианты тоже чисты (`0` нарушений `aria-required-children`, `aria-prohibited-attr` и `label-content-name-mismatch`). | ![TC-INT-004-tabs](./screenshots/TC-INT-004-chromium-slotted.png) ![TC-INT-004-seg](./screenshots/TC-INT-004-chromium-segment-slotted.png) |
| `TC-INT-005` | События и `Expose.ids()` | ✅ | `Last Event: clickLite`, `Event Payload: {"event":"clickLite","value":"second"}`, `domIdMatch: true` во всех 3 браузерах. | — |
| `TC-INT-006` | WAI-ARIA клавиатура (`ArrowRight`/`ArrowLeft`/`Home`/`End`/`Enter`/`Space`, `disabled`, изоляция слотов, `blur`, RTL) | ✅ | LTR: фокус на `tablist` → `ui-10081-1-general` → `ArrowRight` → `ui-10081-2-security` (`.d1-tabItem--focus`) → `Enter` → `'security'` → `ArrowRight`+`Space` → `'notifications'` → `disabled` `billing` блокирует `Enter`; `Home`/`End` работают; при уходе фокуса (`afterBlurDesc: null`) слушатель очищается; кнопка слота `Prev` изолирована (`slottedNavDescOnSlotBtn: null`). RTL: `general` → `ArrowLeft` → `security` → `ArrowRight` → `general` во всех 3 браузерах. | — |
| `TC-INT-007` | Покадровая проверка индикатора (`rAF`) и прерывание (60 мс) | ✅ | `sampleCount: 40`, `hadTransitionVar: true`, `finalSelected: 'reports'`, `leakedSettingsStyle: false`, `leakedReportsStyle: false` (Chromium). | — |

### BND — Граничные случаи и жизненный цикл

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | :---: | --- | --- |
| `TC-BND-001` | Граничные значения (`'quoted "val"'`, XSS, Unicode, `260px`, `[]`/`undefined`) | ✅ | `quotedSelected: true`, `hasXssImg: false`, `hasXssText: true`, `hasUnicodeText: true`, `narrowOverflow: false` во всех 3 браузерах. | — |
| `TC-BND-002` | Монтирование / размонтирование (`v-if`) | ✅ | `countBeforeUnmount: 1` → `countUnmounted: 0` → `countRemounted: 1` во всех 3 браузерах. | — |

### RSP — Адаптивность

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | :---: | --- | --- |
| `TC-RSP-001` | Reflow на `1440×900`, `1024×768`, `768×1024`, `375×812`, `320×568` | ✅ | `overflow: false` на всех ширинах (Chromium: 5/5, Firefox: 2/2, WebKit: 2/2). | ![TC-RSP-001-320](./screenshots/TC-RSP-001-chromium-320x568.png) |

### A11Y — Доступность (WCAG 2.2 AA)

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | :---: | --- | --- |
| `TC-A11Y-001` | Семантика `tablist` и `axe-core` (Light и Dark) | ⚠️ | На уровне компонента и страницы демо — **0 нарушений**: `role="tablist"`, `aria-orientation="horizontal"`, `tabindex="0"`, `aria-labelledby` (включает ID видимого бейджа: `badgeIdLinked: true`, `badgeText: "analyticsAnalytics 4"`), `aria-label` на граничных безымянных табах заданы корректно; **`aria-required-children: 0`, `aria-prohibited-attr: 0`, `label-content-name-mismatch: 0`, `button-name: 0`** во всех 3 браузерах (Light и Dark), а также на `/component-segment-control`. Единственное оставшееся замечание `axe-core` — внешнее `document-title` (шаблон `packages/demo/index.html` без `<title>`). | — |
| `TC-A11Y-002` | `forced-colors: active` и `prefers-reduced-motion: reduce` | ✅ | Чёткие границы активного и сфокусированного таба в `forced-colors`; при `prefers-reduced-motion: reduce` выставлено `transitionDuration: '0s'` (Chromium). | ![TC-A11Y-002](./screenshots/TC-A11Y-001-chromium-forced-colors.png) |

### LOG — Здоровье рантайма

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | :---: | --- | --- |
| `TC-LOG-001` | Ошибки консоли, `pageerror`, сетевые сбои | ⚠️ | Chromium/WebKit: `0` ошибок, `0` предупреждений, `0` `pageerror`, `0` failed requests. Firefox: `0` ошибок, `1` предупреждение о Quirks Mode (`packages/demo/index.html` без `<!DOCTYPE html>`). | — |

---

## 3. Инженерный и UX-аудит

1. **Изоляция слотов `#leading` / `#trailing` вне `role="tablist"` (`TabsNavigationDesignAbstract.tsx`, исправлено):** при наличии боковых слотов вкладки оборачиваются во внутренний `<div role="tablist">` внутри `HorizontalScroll`, куда переносятся `this.item.binds` и `aria-*` атрибуты (атрибуты контейнера остаются на корне `HorizontalScroll`). В `TabsNavigation/style.scss`, `SegmentControl/style.scss` и `D1TabsNavigation/styleToken.scss` добавлены раскладка сетки, центрирование сегментов и `:focus-visible` `4px` outline для `& > [role="tablist"]`. Подтверждено `0` нарушениями `aria-required-children` в Chromium, Firefox и WebKit и для `TabsNavigation`, и для `SegmentControl`.
2. **Регресс после удаления `TabsNavigationControl.binds` и исправления RTL `getInitialScrollLeft` (`TC-INT-006`, `TC-VIS-003`):** все клавиатурные сценарии и RTL-навигация работают без регрессий во всех 3 браузерах.
3. **`label-content-name-mismatch` у `TabItem` с `badge` (`TC-A11Y-001`, исправлено):** в `TabItem.ts` бейджу через `BadgeInclude` назначается детерминированный SSR-безопасный `id` (`getElementId()` с приоритетом `badgeAttrs.id` и `badge.id`), а геттер `aria` объединяет `labelId` и `badgeId` в `aria-labelledby` для видимых текстовых бейджей (исключая `badgeDot`, `dot`, `hide`, иконки без текста/`ariaLabel` и табы без метки). В `TabItemDesign.tsx` между `label` и `badge` добавлен пробельный текстовый узел в flex-контейнере, чтобы `Analytics` и `4` не склеивались в `"Analytics4"`. Подтверждено `0` нарушениями `label-content-name-mismatch` в Chromium, Firefox и WebKit на `D1TabsNavigation` и `D1SegmentControl`.
4. **Граничные табы без текста в демо (`TC-A11Y-001`, исправлено):** в `DemoTabsNavigationPage.vue` элементам `boundaryTabs` со значениями `empty` (`''`) и `whitespace` (`'   '`) добавлен `aria-label` (`'Empty label tab'`, `'Whitespace label tab'`) — `0` нарушений `button-name` во всех 3 браузерах.
5. **Граничный кейс RTL `scroll-snap` на пустом табе шириной `24px` (`TC-VIS-003`, исправлено):** в `TabsNavigationIndicator.ts` (`getInitialScrollLeft`) учтён inline-start `bleed`-отступ через `getComputedStyle(element)` (`paddingRight` в RTL и `paddingLeft` в LTR), что убирает попадание `Boundary tabs` (`24px`, RTL `320×568`) на порог snap `-12px`: `visibleWithinNav: true` во всех 3 браузерах (`scrollLeft: 0` в Firefox/WebKit, `scrollLeft: 1` в Chromium).
6. **Оболочка демо и окружение:** `packages/demo/index.html` без `<!DOCTYPE html>` и `<title>` (внешний шаблон приложения); iOS Simulator (`xcrun simctl`) не запускался из-за отсутствия инструмента.

---

## 4. Активный журнал дефектов

| ID | Приоритет | Дата | Окружение | Статус | Описание |
| --- | :---: | :---: | --- | :---: | --- |
| `TC-A11Y-001` *(tablist)* | `P1` | 2026-12-25 | Chromium, Firefox, WebKit (Light & Dark) | **Исправлен** | `aria-required-children` в слотах `#leading` / `#trailing` — слоты вынесены за пределы внутреннего `<div role="tablist">` в `TabsNavigationDesignAbstract.tsx`, проверено на `TabsNavigation` и `SegmentControl`. |
| `TC-A11Y-001` *(badge)* | `P2` | 2026-12-25 | Chromium, Firefox, WebKit (Light & Dark) | **Исправлен** | `label-content-name-mismatch` у `TabItem` с `badge` — в `TabItem.ts` добавлена привязка `aria-labelledby="${labelId} ${badgeId}"` (унаследовано в `SegmentControlItem`), в `TabItemDesign.tsx` добавлен разделительный пробел между `.d1-tabItem__label` и `.d1-tabItem__badge`. Проверено: `0` нарушений на `D1TabsNavigation` и `D1SegmentControl`. |
| `TC-A11Y-001` *(демо)* | `P2` | 2026-12-25 | Chromium, Firefox, WebKit (Light & Dark) | **Исправлен** | `button-name` на безымянных boundary-табах `empty`/`whitespace` в `DemoTabsNavigationPage.vue` — добавлены `aria-label`. Проверено: `0` нарушений. |
| `TC-VIS-003` *(bleed RTL)* | `P3` | 2026-12-25 | Chromium, Firefox, WebKit (`320×568`, RTL) | **Исправлен** | `TabsNavigationIndicator.getInitialScrollLeft` учитывает `paddingLeft` (LTR) и `paddingRight` (RTL) из `getComputedStyle(element)` — `Boundary tabs` (`24px`) в RTL на `320×568` имеют `visibleWithinNav: true` (`0` / `1` вместо `-24`). |
| `TC-A11Y-001` / `TC-LOG-001` *(оболочка)* | `P3` | 2026-12-25 | Chromium, Firefox, WebKit | Внешний контекст | `document-title` (`<html>`) и Quirks Mode в Firefox вызваны минимальным шаблоном `packages/demo/index.html` вне конструкторов и демо-страницы компонента. |
