# Спецификация визуального и функционального тестирования: `PageArea` (`D1PageArea`)

- **Целевой компонент**: `PageArea` (`packages/constructor/src/constructors/PageArea/`) / `D1PageArea`
- **Демонстрационная страница**: `packages/demo/src/pages/components/DemoPageAreaPage.vue` (`/component-page-area`)
- **Матрица окружений**: Chromium (Blink), Firefox (Gecko), WebKit (Safari engine), встроенный браузер (baseline) и iOS 27.3 Safari Simulator.

## Категории проверок
- `TC-VIS-001` (P0): Иерархическое делегирование внутри `D1Container`: `demo-page-area-root` (`main.d1-page`) → `demo-page-area-level-section` (`section.d1-section`) → `demo-page-area-level-block` (`div.d1-block`) → `demo-page-area-level-group` (`div.d1-group`).
- `TC-VIS-002` (P2): Тёмная тема (`.d1-dark`).
- `TC-INT-001` (P0): Интерактивные кнопки (`tag: article`, `tagHeader: h3`, `area: compact`, `Toggle Icon Turn`, `Toggle Icon Visibility`) и `Action Trigger` (`actionClicks` увеличивается).
- `TC-INT-002` (P1): Слоты (`headline`, `label`, `caption`, `trailing`, `description`, `default`) и объектная иконка с `selected` (`demo-page-area-icon-object`).
- `TC-INT-003` (P1): Жизненный цикл (`v-if` `Unmount PageArea` / `Mount PageArea`).
- `TC-BND-001` (P1): `0` отображается (`demo-page-area-zero`), пустые/пробельные строки скрывают заголовок (`demo-page-area-empty`), XSS-строка экранирована (`window.__xss === undefined`), узкий контейнер (`220px`) не вызывает переполнения.
- `TC-RSP-001` (P1): Адаптивность `1440×900`, `768×1024`, `375×812` + iOS 27.3 Safari.
- `TC-A11Y-001` (P1): `demo-pa-label-id`, `demo-pa-desc-id` и семантические заголовки `h1`/`h2`/`h3`/`h4`.
- `TC-LOG-001` (P0): `0` `console.error`, `0` `pageerror`, `0` failed requests.
