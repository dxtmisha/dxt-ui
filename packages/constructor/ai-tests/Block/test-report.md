# Test Report: `D1Block` (`Block`)

## 1. Executive Summary

- **Компонент:** [D1Block.vue](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/Block/D1Block.vue) / [Block](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Block)
- **URL:** `http://localhost:3001/component-block`
- **Дата прогона:** 2026-12-21T23:08+07:00
- **Среда:** Built-in WebView Browser (Chromium), macOS, `1440×900`, `768×1024`, `375×812`, `320×568`
- **Итог:** **11 ✅ / 2 ⚠️ / 0 ❌ / 0 ⏭️** (из `13` сценариев; регресс после фикса `HeaderInclude.ts` прошёл чисто).

## 2. Baseline Matrix

### VIS — Визуальный рендеринг

| ID | Scenario | Status | Actual Result | Screenshot |
| --- | --- | --- | --- | --- |
| `TC-VIS-001` | Light / LTR, `Back` (`size="xs"`), `D1Section description` | ✅ | Всё отображается ровно; зазор между кнопкой `Back` (`size="xs"`, `32px`) и `<h1>Block</h1>` составляет `17px` (~`16px` + бордер). | ![TC-VIS-001](./screenshots/TC-VIS-001-desktop-light-ltr.png) |
| `TC-VIS-002` | Тёмная тема (`html.d1-dark`) | ✅ | Высокий контраст у заголовков, текста, рамок и кнопок (включая новую кнопку `Back`). | ![TC-VIS-002](./screenshots/TC-VIS-002-desktop-dark-ltr.png) |
| `TC-VIS-003` | RTL-режим (`html[dir="rtl"]`) | ✅ | Корректное зеркалирование: `lock` справа, `Recommended` слева, стрелка `Back` → `→`. | ![TC-VIS-003](./screenshots/TC-VIS-003-desktop-light-rtl.png) |

### INT — Интерактивность и состояния

| ID | Scenario | Status | Actual Result | Screenshot |
| --- | --- | --- | --- | --- |
| `TC-INT-001` | Корневой тег и уровень заголовка | ✅ | `div`/`section`/`article`/`aside` и `h1`..`h6` переключаются и меняют реальные DOM-теги. | — |
| `TC-INT-002` | Иконки (`iconTurn`, `iconHide`, `selected`, `icon=null`) | ✅ | Регресс после фикса `HeaderInclude.ts`: при `isSelected: true` иконка `star` (`d1-icon__icon`) корректно переключается на `favorite` (сердце, `d1-icon__iconActive`), при повторном клике возвращается в `star`. `iconTurn`, `iconHide` и `icon=null` (`0` иконок) работают. | ![TC-INT-002](./screenshots/TC-INT-002-selected-icon-fixed.png) |
| `TC-INT-003` | Слоты и кнопка `Edit` | ✅ | Все 6 слотов отрендерены, клик по `Edit` увеличил `actionClicks` с `0` до `1`. | — |
| `TC-INT-004` | Составные интеграции, `area`, lifecycle `v-if` | ✅ | `D1Badge`, `D1Bleed`, `D1Alert` работают; `area` переключает тело `#block` ↔ `#compact` (trailing остаётся `#header`); `Unmount/Mount` чисто работают. | — |

### BND — Граничные случаи и безопасность

| ID | Scenario | Status | Actual Result | Screenshot |
| --- | --- | --- | --- | --- |
| `TC-BND-001` | Пустой, пробелы, `0`, длинный токен, Unicode, XSS, `280px` | ✅ | У `empty`, `whitespace`, `body-only` `0` обёрток `.d1-block__body`; `0` отображается во всех 4 полях; длинный токен переносится ровно; XSS экранирован (`0` `<img>`); узкий `280px` без обрезания. | ![TC-BND-001](./screenshots/TC-BND-001-boundary-narrow-lifecycle.png) |

### RSP — Адаптивность

| ID | Scenario | Status | Actual Result | Screenshot |
| --- | --- | --- | --- | --- |
| `TC-RSP-001` | Планшет `768×1024` | ✅ | `mainRight=752`, `overflowsViewport=false`. | — |
| `TC-RSP-002` | Мобильный `375×812` | ⚠️ | `overflowsViewport=false`, но слово `Recommended` в caption разрывается посредине (`Recommende` / `d`). | ![TC-RSP-002](./screenshots/TC-RSP-002-mobile-375x812.png) |
| `TC-RSP-003` | Узкий мобильный `320×568` | ⚠️ | `overflowsViewport=false`, но слово `Recommended` разрывается (`Recommen` / `ded`). | ![TC-RSP-003](./screenshots/TC-RSP-003-mobile-320x568.png) |

### A11Y — Доступность

| ID | Scenario | Status | Actual Result | Screenshot |
| --- | --- | --- | --- | --- |
| `TC-A11Y-001` | `role="region"`, `aria-labelledby`, `aria-describedby`, `Tab`, target size | ✅ | Все `aria-*` атрибуты ссылаются на реальные DOM `id`; `Tab` переходит с `Header Action` (`122.7×40px`) на `Body Action` (`788×40px`). | — |

### LOG — Состояние рантайма

| ID | Scenario | Status | Actual Result | Screenshot |
| --- | --- | --- | --- | --- |
| `TC-LOG-001` | Консоль и сеть | ✅ | `50` запросов, `0` неуспешных (`>= 400`), ошибок консоли нет. | — |

## 3. Engineering and UX Audit

- Кнопка `Back` (`size="xs"` + `ui.v('?sys.spacing.md')`) и описание `<D1Section description="...">` выглядят аккуратно во всех темах и направлениях (`LTR`/`RTL`).
- Подтверждён кросс-компонентный баг: проп `selected` на `D1Block` не передаётся в `HeaderInclude` → `D1Header` → `D1Icon`.

## 4. Active Failure and Regression Log

Активных дефектов нет (`0 ❌`).

### ~~`TC-INT-002`~~ — **ИСПРАВЛЕНО** (2026-12-21T23:22+07:00)
- **Причина:** [HeaderInclude.toBinds()](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Header/HeaderInclude.ts#L160-L176) не пробрасывал `selected` в `Header`.
- **Исправление:** добавлен `selected: props.selected` в `HeaderInclude.toBinds()` (и `this.props.tag?.trim() || 'div'` в `Block.ts`).
- **Повторная проверка:** `@dxtmisha/constructor` пересобран (`3.54s`), в браузере подтверждён переход `star` → `favorite` → `star`, `0` ошибок консоли и сети (`50` запросов).
