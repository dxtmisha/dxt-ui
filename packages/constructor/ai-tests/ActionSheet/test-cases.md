# Спецификация тестов: ActionSheet (`D1ActionSheet`)

- **Конструктор:** `packages/constructor/src/constructors/ActionSheet`
- **UI-обёртка:** `packages/d1/src/components/Ui/ActionSheet/D1ActionSheet.vue`
- **Демо-страница:** `http://localhost:3001/component-action-sheet` (`packages/demo/src/pages/components/DemoActionSheetPage.vue`)

## VIS — Визуальный рендеринг
- `TC-VIS-001` (P1): обзор страницы (`1440×900`).
- `TC-VIS-002` (P1): открытие базового `ActionSheet` (боковая панель, скрим, кнопка `×`, футер).
- `TC-VIS-003` (P1): `Bars & Actions` (`D1Bars` + `D1Actions` с `role="group"` и `align="auto"`).
- `TC-VIS-004` (P2): варианты ширины (`sm`, `md`, `lg`, `auto`), слоты, `barsHide`/`actionsHide`, `closeButton=false`.

## INT — Функциональное поведение
- `TC-INT-001` (P1): открытие/закрытие триггером, `×`, кликом по скриму, `Escape`.
- `TC-INT-002` (P1): `touchClose: true` vs `false` (наличие/отсутствие `__touch` и `__tab`).
- `TC-INT-003` (P1): `persistent`, `autoClose`, `disabled`, `async beforeOpen/beforeClose`, `Unmount`/`Mount`.
- `TC-INT-004` (P1): события (`actions`, `actionsLite`, `bars`, `barsLite`, `barsBack`, `update:open`, `update:modelOpen`, `window`).
- `TC-INT-005` (P1): `v-model:open`, `v-model:modelOpen`, `expose`-методы (`toOpen`, `setOpen`, `toClose`, `toggle`).

## BND — Граничные значения и безопасность
- `TC-BND-001` (P1): длинный неразрывный токен, длинный скроллируемый контент, число `0`, Unicode/emoji, XSS (`<img src=x onerror=alert(1)>`).

## RSP — Адаптивность
- `TC-RSP-001` (P2): планшет `768×1024`.
- `TC-RSP-002` (P1): мобильный `375×812` (переход в bottom sheet).
- `TC-RSP-003` (P1): узкий мобильный `320×568`.

## A11Y — Доступность
- `TC-A11Y-001` (P0): `role="dialog"`, `aria-modal="true"`, `aria-labelledby`/`aria-describedby`, `role="group"` у `D1Actions`, focus trap и возврат фокуса.
- `TC-A11Y-002` (P1): `aria-hidden="true"` на декоративной ручке `.d1-actionSheet__tab` и доступные имена кнопок.

## LOG — Консоль, сеть и SSR
- `TC-LOG-001` (P1): ошибки консоли, предупреждения Vue и сетевые запросы (`>= 400`).
- `TC-LOG-002` (P1): SSR-изоморфизм (`ActionSheet.ssr.test.ts`).
