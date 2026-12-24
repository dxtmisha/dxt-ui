# Спецификация визуального и функционального тестирования: `TextLabel` (`D1TextLabel`)

- **Целевой компонент**: `TextLabel` / `D1TextLabel`
- **Демонстрационная страница**: `packages/demo/src/pages/components/DemoTextLabelPage.vue` (`/component-text-label`)
- **Матрица окружений**: Chromium (Blink), WebKit (Safari engine), встроенный браузер (baseline); Firefox (`⚠️` если недоступен).

## Категории проверок
- `TC-VIS-001` (P0): Размеры `xs`, `sm`, `md`, `lg`, числовое значение (`100`), слот `default` (чистый и комбинированный).
- `TC-VIS-002` (P2): Тёмная тема (`.d1-dark`).
- `TC-INT-001` (P0): Интерактивные кнопки `Cycle Size`, `Cycle Tag`, `Cycle Content (Text / 0 / Empty)`, `Toggle Custom ID` обновляют `[data-testid="demo-text-label-dynamic"]` (включая скрытие при `""`).
- `TC-INT-002` (P1): Клик по `[data-testid="demo-text-label-interactive"]` и кнопка `Inspect elementHtml`.
- `TC-INT-003` (P1): Жизненный цикл (`v-if` `Toggle Mount`).
- `TC-BND-001` (P1): Пустые/пробельные строки не рендерятся, `0` рендерится (`demo-text-label-zero`), Unicode и XSS-строка экранируются, узкий контейнер (`240px`) переносит длинный токен.
- `TC-RSP-001` (P1): Адаптивность `1440×900`, `768×1024`, `375×812`.
- `TC-A11Y-001` (P1): Динамические теги (`div`, `span`, `p`, `h2`, `h3`, `h4`, `label`), `labelId="a11y-label-heading"`, `aria-labelledby`, `for="a11y-label-input"`.
- `TC-LOG-001` (P0): `0` `console.error`, `0` `pageerror`, `0` failed requests.
