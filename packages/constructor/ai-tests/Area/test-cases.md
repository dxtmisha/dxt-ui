# Спецификация тестов: Area (`D1Area`)

- **Конструктор:** `packages/constructor/src/constructors/Area`
- **UI-обёртка:** `packages/d1/src/components/Ui/Area/D1Area.vue`
- **Демо-страница:** `http://localhost:3001/component-area` (`packages/demo/src/pages/components/DemoAreaPage.vue`)

## VIS — Визуальный рендеринг
- `TC-VIS-001` (P1): динамическое переключение слотов и `scoped` slots (`1440×900`).
- `TC-VIS-002` (P1): наследование контекста (`D1Group`), fallback `#default` и пустой рендер.
- `TC-VIS-003` (P1): вложенные провайдеры и переопределение.

## INT — Функциональное поведение
- `TC-INT-001` (P1): переключение `activeArea` (`header`, `sidebar`, `content`, `unknown`, `undefined`).
- `TC-INT-002` (P1): вложенные провайдеры (`inner`, `clear`, `missing`).
- `TC-INT-003` (P1): `Unmount`/`Mount` провайдера и компонента `D1Area`.

## BND — Граничные значения и безопасность
- `TC-BND-001` (P1): `""`, `" "`, `"0"`, `toString`, `constructor`, `__proto__`, длинный токен, Unicode/emoji, XSS.

## RSP — Адаптивность
- `TC-RSP-001` (P2): планшет `768×1024`.
- `TC-RSP-002` (P1): мобильный `375×812`.
- `TC-RSP-003` (P1): узкий мобильный `320×568`.

## A11Y — Доступность
- `TC-A11Y-001` (P1): отсутствие лишних wrapper `<div>` и сохранность семантики слотов.

## LOG — Консоль, сеть и SSR
- `TC-LOG-001` (P1): ошибки консоли и сетевые запросы (`>= 400`).
- `TC-LOG-002` (P1): SSR-изоморфизм (`Area.ssr.test.ts`).
