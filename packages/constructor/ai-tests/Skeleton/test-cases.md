# Спецификация визуального и функционального тестирования: `Skeleton` (`D1Skeleton`)

- **Целевой компонент**: `Skeleton` (`packages/constructor/src/constructors/Skeleton/`) / `D1Skeleton`
- **Демонстрационная страница**: `packages/demo/src/pages/components/DemoSkeletonPage.vue` (`/component-skeleton`)
- **Матрица окружений**: Chromium (Blink), WebKit (Safari engine), встроенный браузер (baseline); Firefox (`⚠️` если недоступен).

## VIS — Визуальный рендеринг
- `TC-VIS-001` (P0): Активный и неактивный `D1Skeleton` (`--active`, `--visible`, `--invisible`), переключение через кнопку `Toggle Active`.
- `TC-VIS-002` (P1): Все 9 CSS-классов `d1-skeleton__*` (`text`, `textVariant`, `background`, `backgroundVariant`, `backgroundBefore`, `backgroundAfter`, `border`, `borderVariant`, `none`).
- `TC-VIS-003` (P1): Scoped slot `#default` с передачей `SkeletonClassesList` и переключением `Toggle Slot Skeleton`.
- `TC-VIS-004` (P2): Тёмная тема (`.d1-dark`) и проверка `prefers-reduced-motion: reduce`.

## INT — Функциональное поведение
- `TC-INT-001` (P0): Комбинации `active`, `invisible`, pending delay (`delay=60000`) и отрицательные задержки (`-50`/`-100`).
- `TC-INT-002` (P1): Задержки `delay` и `delayHide` (числа и строки `360`/`800`/`1000`) при переключении `Toggle Delays`.
- `TC-INT-003` (P1): Наследование провайдера (вложенный `D1Skeleton`) и дочерние компоненты (`D1Cell`, `D1Icon`, `D1Button` с `is-skeleton`, `D1SkeletonItem`).
- `TC-INT-004` (P1): Публичное API `expose.isActive()` (`Activate Immediate`, `Activate Delayed (500ms)`, `Deactivate`, `Read Expose State`).
- `TC-INT-005` (P1): Жизненный цикл (`v-if` монтаж и размонтирование во время `delay=500`).

## BND — Граничные случаи
- `TC-BND-001` (P1): Пустые `empty-inactive-skeleton` / `empty-active-skeleton`, `''`, `'   '`, `0`, длинный неразрывный текст в узком контейнере (`240px`), Unicode/эмодзи и XSS-строка (`<img src=x onerror=alert(1)>`).

## RSP — Адаптивность
- `TC-RSP-001` (P1): Отсутствие горизонтального переполнения страницы на `1440×900`, `768×1024`, `375×812`.

## A11Y — Доступность
- `TC-A11Y-001` (P0): `aria-busy="true"` и `inert` на `[data-testid="a11y-skeleton"]`, блокировка клика по внутренней кнопке `Protected Inner Action` (`Inner Click Count: 0`), снятие `inert`/`aria-busy` при выключении `active` или `invisible`.

## LOG — Здоровье runtime
- `TC-LOG-001` (P0): `0` `console.error`, `0` `pageerror`, `0` failed requests.
