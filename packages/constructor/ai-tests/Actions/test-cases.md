# Спецификация тестов: Actions (`D1Actions`)

- **Конструктор:** `packages/constructor/src/constructors/Actions`
- **UI-обёртка:** `packages/d1/src/components/Ui/Actions/D1Actions.vue`
- **Демо-страница:** `http://localhost:3001/component-actions` (`packages/demo/src/pages/components/DemoActionsPage.vue`)

## VIS — Визуальный рендеринг
- `TC-VIS-001` (P1): `Basic Lists` (только `list`, оба списка, только `listSecondary`).
- `TC-VIS-002` (P1): `Alignments` (`right`, `left`, `center`, `block`, `auto`, `none`).
- `TC-VIS-003` (P1): `Paddings` (`sm`, `md`, `lg`, `ySm`, `yMd`, `yLg`, `none`, `lg` + `paddingByIndent`).
- `TC-VIS-004` (P2): `Shared Button Attributes` (`size`, `palette`, `outline`).
- `TC-VIS-005` (P1): `Slots` (`#default`, `#secondary`, оба слота, `list` + слоты).
- `TC-VIS-006` (P1): `Button States`, `Skeleton`, `Wrap` и `Flexibility` (`adaptiveSm..2xl`, `containerSm..2xl`).

## INT — Функциональное поведение
- `TC-INT-001` (P1): `Disabled`/`Readonly`/`Loading`/`Enabled` и динамические переключатели `Toggle Disabled/Loading/Skeleton`.
- `TC-INT-002` (P1): `Events & Handler Composition` (`click`, `clickLite`, порядок `emit + buttonAttrs + item`).
- `TC-INT-003` (P1): `Dynamic Controls & Lifecycle` (все 6 `align`, `Add Item`, `Reorder`, `Clear`, `Reset`, `Unmount`/`Mount`).

## BND — Граничные значения и безопасность
- `TC-BND-001` (P1): пустые списки, `0`, `-10`, `3.14`, `'A'`, `''`, `'   '`, длинный текст, неразрывный токен, Unicode/emoji, XSS (`<img src=x onerror=alert(1)>`).

## RSP — Адаптивность
- `TC-RSP-001` (P2): `1440×900`.
- `TC-RSP-002` (P1): `768×1024` и `375×812`.
- `TC-RSP-003` (P1): `320×568`.

## A11Y — Доступность
- `TC-A11Y-001` (P1): `role` и `aria-label` (по умолчанию, `role="toolbar"`, `textActions`).
- `TC-A11Y-002` (P1): порядок DOM/Tab и клавиатурная активация (`Tab` + `Enter`/`Space`), включая `align="block"`.

## LOG — Консоль, сеть и SSR
- `TC-LOG-001` (P1): ошибки консоли, предупреждения Vue и сетевые запросы (`>= 400`).
- `TC-LOG-002` (P1): SSR-изоморфизм (`Actions.ssr.test.ts`).
