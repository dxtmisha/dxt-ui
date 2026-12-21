# Спецификация тестов: Anchor (`D1Anchor`)

- **Конструктор:** `packages/constructor/src/constructors/Anchor`
- **UI-обёртка:** `packages/d1/src/components/Ui/Anchor/D1Anchor.vue`
- **Демо-страница:** `http://localhost:3001/component-anchor` (`packages/demo/src/pages/components/DemoAnchorPage.vue`)

## VIS — Визуальный рендеринг
- `TC-VIS-001` (P1): базовые якоря, слоты, `shift` (`1440×900`).
- `TC-VIS-002` (P1): режимы `isCopy`, кастомные иконки (`string` / `object`), тултипы.
- `TC-VIS-003` (P1): скрытые якоря (`hide: true`), динамические состояния и `expose`.

## INT — Функциональное поведение
- `TC-INT-001` (P1): клик по стандартному якорю (скролл + обновление hash).
- `TC-INT-002` (P1): клик по `isCopy` (тултип, смена иконки, `delayHide`).
- `TC-INT-003` (P1): клавиатура (`Tab` + `Enter` / `Space`) на `isCopy`.
- `TC-INT-004` (P1): программный `go()`, динамические переключатели и `Unmount`/`Mount`.

## BND — Граничные значения и безопасность
- `TC-BND-001` (P1): отсутствие `name`, пустой `label`, `0`, длинный неразрывный токен, Unicode/emoji, XSS.

## RSP — Адаптивность
- `TC-RSP-001` (P2): планшет `768×1024`.
- `TC-RSP-002` (P1): мобильный `375×812`.
- `TC-RSP-003` (P1): узкий мобильный `320×568`.

## A11Y — Доступность
- `TC-A11Y-001` (P1): `aria-current`, `id` vs `name`, `role="button"`/`tabindex`, имена icon-only кнопок.
- `TC-A11Y-002` (P1): `aria-hidden="true"` у скрытых якорей и `:focus-visible`.

## LOG — Консоль, сеть и SSR
- `TC-LOG-001` (P1): ошибки консоли, предупреждения Vue и сетевые запросы (`>= 400`).
- `TC-LOG-002` (P1): SSR-изоморфизм (`Anchor.ssr.test.ts`).
