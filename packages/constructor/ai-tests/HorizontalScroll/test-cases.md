# Спецификация визуального и функционального тестирования: `HorizontalScroll` (`D1HorizontalScroll`)

- **Целевой компонент**: `HorizontalScroll` (`packages/constructor/src/constructors/HorizontalScroll/`) / `D1HorizontalScroll`
- **Демонстрационная страница**: `packages/demo/src/pages/components/DemoHorizontalScrollPage.vue` (`/component-horizontal-scroll`)
- **Матрица окружений**: Chromium (Blink), WebKit (Safari engine), встроенный браузер (baseline); Firefox (`⚠️` если недоступен).

## VIS — Визуальный рендеринг
- `TC-VIS-001` (P0): Базовый горизонтальный скролл-контейнер (`hs-basic`) с `classItem` и `classItemSelected`, `overflow-x: auto`, `grid-auto-flow: column`, горизонтальное переполнение (`scrollWidth > clientWidth`).
- `TC-VIS-002` (P1): Варианты `align` (`left`, `center`, `right`, `block`) и `bleed` (`true` vs `false`).
- `TC-VIS-003` (P2): Тёмная тема (`.d1-dark`).

## INT — Функциональное поведение
- `TC-INT-001` (P0): Автопрокрутка к выбранному элементу при монтировании и через кнопку `toSelected()` (`[data-testid="hs-to-selected-btn"]`) в `hs-expose` (`scrollLeft > 0`).
- `TC-INT-002` (P1): Публичное API `expose.getElement()` (`[data-testid="hs-inspect-btn"]`) возвращает `DIV` с актуальными `scrollLeft` и `scrollWidth`.
- `TC-INT-003` (P1): Полиморфные теги (`section`, `nav`, `ul` с `li`).
- `TC-INT-004` (P1): Жизненный цикл (`v-if` размонтирование и повторный монтаж в `hs-lifecycle`).

## BND — Граничные случаи
- `TC-BND-001` (P2): Пустой слот (`hs-empty`).
- `TC-BND-002` (P1): Узкий контейнер (`260px`, `hs-narrow`), длинный неразрывный токен, Unicode/эмодзи и `0`, скроллируемость внутри контейнера без растяжения страницы.

## RSP — Адаптивность
- `TC-RSP-001` (P1): Отсутствие горизонтального переполнения страницы (`document.documentElement.scrollWidth <= window.innerWidth`) на `1440×900`, `768×1024`, `375×812`.

## A11Y — Доступность
- `TC-A11Y-001` (P1): Атрибуты `role="region"`, `aria-label`, `tabindex="0"` на `hs-a11y`, клавиатурная прокрутка (`ArrowRight`) после фокуса.

## LOG — Здоровье runtime
- `TC-LOG-001` (P0): `0` `console.error`, `0` `pageerror`, `0` failed requests.
