# Test Cases: `D1Button` (`Button`)

- **Целевой компонент:** `D1Button` (`packages/d1/src/components/Ui/Button`) → `@dxtmisha/constructor` (`packages/constructor/src/constructors/Button`)
- **URL стенда:** `http://localhost:3002/component-button` (`packages/demo/src/pages/components/DemoButtonPage.vue`)

## VIS — Визуальный рендеринг
- **`TC-VIS-001`** (`P0`): Light / LTR (`1440×900`) — `Appearances`, `Sizes` (`xs`..`xl`), `24 Palettes`, `Icons & Modifiers`, `Visual States`, `Shapes/Align`.
- **`TC-VIS-002`** (`P1`): Dark (`html.d1-dark`, `1440×900`) — контраст всех появлений, палитр и иконок.
- **`TC-VIS-003`** (`P1`): RTL (`html[dir="rtl"]`, `1440×900`) — зеркалирование `iconDir`, `trailingDirOnly`, `Both Icons` и `labelDir` (включая реальный собранный `styleToken.css`).

## INT — Интерактивность и состояния
- **`TC-INT-001`** (`P0`): `Interactive State Toggles` (`Toggle Skeleton`, `Disabled`, `Loading`, `Selected`).
- **`TC-INT-002`** (`P0`): `Blocked & Guarded Actions` (`disabled`, `readonly`, `loading` → `Blocked Click Count: 0` + атрибуты).
- **`TC-INT-003`** (`P0`): `Tags, Links & Form Integration` (`button`, `a` `href`/`to`, `span role="button"`, `Span Disabled`, `Submit Form`, `Reset Form`).
- **`TC-INT-004`** (`P0`): `Events & Expose Methods` (`click`, `clickLite`, `getValue()`, `getDetail()`, смена payload).
- **`TC-INT-005`** (`P1`): `Lifecycle & Conditional Mount` (`Toggle Mount` → `0`/`1`).

## BND — Границы и безопасность
- **`TC-BND-001`** (`P1`): `""`, `"   "`, no props, `0`, `-42`, `3.14`, Unicode/emoji, XSS `<img src=x onerror=alert(1)>`, `ellipsis` и `180px` контейнер.

## RSP — Адаптивность
- **`TC-RSP-001`** (`P1`): `768×1024` — нет переполнения документа.
- **`TC-RSP-002`** (`P1`): `375×812` — нет переполнения документа.
- **`TC-RSP-003`** (`P1`): `320×568` — нет переполнения документа.

## A11Y — Доступность
- **`TC-A11Y-001`** (`P0`): `aria-label` на icon-only (`48×48px`), `label-id`, фокус на `tag="span"`, `smallTargetsCount: 0`, `rel="noopener"` на `target="_blank"`.

## LOG — Состояние рантайма
- **`TC-LOG-001`** (`P0`): `0` ошибок/предупреждений консоли и `0` неуспешных запросов.
