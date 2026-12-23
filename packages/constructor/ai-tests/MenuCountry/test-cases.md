# Test Cases: `D1MenuCountry` (`MenuCountry`)

- **Целевой компонент:** `D1MenuCountry` (`packages/d1/src/components/Ui/MenuCountry`) → `@dxtmisha/constructor` (`packages/constructor/src/constructors/MenuCountry`)
- **URL стенда:** `http://localhost:3002/component-menu-country` (`packages/demo/src/pages/components/DemoMenuCountryPage.vue`)

## VIS — Визуальный рендеринг
- **`TC-VIS-001`** (`P0`): Light / LTR (`1440×900`) — обзор стенда (`14` групп), открытие `Basic Usage` (`259` стран, флаги `21×21`, `brokenIcons: 0`), `Embedded & Search`.
- **`TC-VIS-002`** (`P1`): Dark (`html.d1-dark`, `1440×900`) — читаемость и контраст встроенного меню и кнопок.
- **`TC-VIS-003`** (`P1`): RTL (`html[dir="rtl"]`, `1440×900`) — зеркалирование layout, флагов и направление телефонных кодов `+86`, `+33`, `+49`, `+81`, `+7`, `+44`, `+1`, `+84`.

## INT — Интерактивность и состояния
- **`TC-INT-001`** (`P0`): `Filtered List` (`8` стран → `North America (3)` → `Empty List` fallback на `259`).
- **`TC-INT-002`** (`P0`): `Phone Dial Codes & Alternative Code Groups` (`show-phone-code`, группы `DO`/`VA`, выбор `+1-829` → `DO-1-829`).
- **`TC-INT-003`** (`P1`): `Language Localization` (`en` → `ru` → `vi` → `fr` с сохранением `selected: VN`).
- **`TC-INT-004`** (`P0`): `Selection Modes` (`is-selected-by-value`, `byKey`, `Array`, `v-model:model-selected`).
- **`TC-INT-005`** (`P1`): `Programmatic v-model Mutation` (`Set JP`, `Clear Selection`).
- **`TC-INT-006`** (`P0`): `Search Options & Focus Control` (`1-829`, `1829` в `filterMode`, `show-search="false"`, `Escape` возврат фокуса и `disable-focus-return`).
- **`TC-INT-007`** (`P1`): `Disabled State`, `Embedded & Search` и все 5 слотов (`control`, `title`, `contextTop`, `contextBottom`, `footer`).
- **`TC-INT-008`** (`P1`): `Events & Expose API` (`toOpen`, `toClose`, `next`, `previous`, `Check Expose`).
- **`TC-INT-009`** (`P1`): `SSR & DOM Lifecycle` (`in-dom`, unmount/mount).

## BND — Границы и безопасность
- **`TC-BND-001`** (`P1`): `''`, `'   '`, `undefined`, неизвестные коды `ZZ`/`XX`, `Unicode`/emoji, XSS `<img src=x onerror=alert(1)>`, контейнер `240px`.

## RSP — Адаптивность
- **`TC-RSP-001`** (`P1`): `768×1024`, `375×812`, `320×568` — отсутствие горизонтального переполнения.

## A11Y — Доступность
- **`TC-A11Y-001`** (`P0`): `aria-label`, `aria-haspopup="listbox"`, `aria-expanded`, `role="listbox"` / `role="option"`, размер кнопки, возврат фокуса.

## LOG — Состояние рантайма
- **`TC-LOG-001`** (`P0`): `0` ошибок/предупреждений консоли и `0` неуспешных запросов.
