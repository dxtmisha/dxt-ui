# Спецификация визуального и функционального тестирования: `TextDescription` (`D1TextDescription`)

- **Целевой компонент**: `TextDescription` / `D1TextDescription`
- **Демонстрационная страница**: `packages/demo/src/pages/components/DemoTextDescriptionPage.vue` (`/component-text-description`)
- **Матрица окружений**: Chromium (Blink), WebKit (Safari engine), встроенный браузер (baseline); Firefox (`⚠️` если недоступен).

## Категории проверок
- `TC-VIS-001` (P0): Размеры `xs`, `sm`, `md`, числовое значение (`42`), слоты `description` (чистый и комбинированный).
- `TC-VIS-002` (P2): Тёмная тема (`.d1-dark`).
- `TC-INT-001` (P0): Интерактивные кнопки `Cycle Size`, `Cycle Tag`, `Cycle Content (Text / 0 / Empty)`, `Toggle Custom ID` обновляют `[data-testid="demo-text-description-dynamic"]` (включая скрытие при `""`).
- `TC-INT-002` (P1): Клик по `[data-testid="demo-text-description-interactive"]` и кнопка `Inspect elementHtml`.
- `TC-INT-003` (P1): Жизненный цикл (`v-if` `Toggle Mount`).
- `TC-BND-001` (P1): Пустые/пробельные строки не рендерятся, `0` рендерится (`demo-text-description-zero`), Unicode и XSS-строка экранируются, узкий контейнер (`240px`) переносит длинный токен.
- `TC-RSP-001` (P1): Адаптивность `1440×900`, `768×1024`, `375×812`.
- `TC-A11Y-001` (P1): Динамические теги (`div`, `p`, `span`, `small`, `figcaption`, `section`), `aria-describedby="a11y-description-hint"`, `role="note"`, `aria-live="polite"`.
- `TC-LOG-001` (P0): `0` `console.error`, `0` `pageerror`, `0` failed requests.
