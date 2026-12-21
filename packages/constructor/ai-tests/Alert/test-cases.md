# Спецификация тестов: Alert (`D1Alert`)

- **Конструктор:** `packages/constructor/src/constructors/Alert`
- **UI-обёртка:** `packages/d1/src/components/Ui/Alert/D1Alert.vue`
- **Демо-страница:** `http://localhost:3001/component-alert` (`packages/demo/src/pages/components/DemoAlertPage.vue`)

## VIS — Визуальный рендеринг
- `TC-VIS-001` (P1): `primary`/`secondary`, иконки, `closeButton`, базовый рендеринг (`1440×900`).
- `TC-VIS-002` (P1): все 24 палитры + `Red Primary`, выравнивание `itemCenter: true` vs `false`.
- `TC-VIS-003` (P1): слоты (`label`, `description`, `body`, `trailing`), `AlertLink`, `D1Actions`, `isSkeleton`.

## INT — Функциональное поведение
- `TC-INT-001` (P1): `closeButton` (fade-out, удаление из DOM, `close` emit) и `Restore Dismissed Alerts`.
- `TC-INT-002` (P1): события (`clickLite`, `linkLite`, `actionsLite`, `close`) и `disabled` кнопка.
- `TC-INT-003` (P1): динамические переключатели (`iconTurn`, `iconHide`, `actionsHide`, `isSkeleton`, `Unmount`/`Mount`).

## BND — Граничные значения и безопасность
- `TC-BND-001` (P1): пустые алерты, `0`/`0`, `-12.5`, длинный неразрывный токен, узкий контейнер, Unicode/emoji, XSS.

## RSP — Адаптивность
- `TC-RSP-001` (P2): планшет `768×1024`.
- `TC-RSP-002` (P1): мобильный `375×812`.
- `TC-RSP-003` (P1): узкий мобильный `320×568`.

## A11Y — Доступность
- `TC-A11Y-001` (P0): `role="alert"`/`status`/`region`, `aria-live`, отсутствие висящих `aria-labelledby`/`aria-describedby`.
- `TC-A11Y-002` (P1): `aria-label` на кнопках закрытия и icon-only, `role="group"` у `D1Actions`, клавиатура (`Tab` + `Enter`/`Space`).

## LOG — Консоль, сеть и SSR
- `TC-LOG-001` (P1): ошибки консоли, предупреждения Vue и сетевые запросы (`>= 400`).
- `TC-LOG-002` (P1): SSR-изоморфизм (`Alert.ssr.test.ts`).
