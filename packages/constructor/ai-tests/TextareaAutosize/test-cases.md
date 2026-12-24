# Спецификация визуального и функционального тестирования: `TextareaAutosize` (`D1TextareaAutosize`)

- **Целевой компонент**: `TextareaAutosize` (`packages/constructor/src/constructors/TextareaAutosize/`) / `D1TextareaAutosize`
- **Демонстрационная страница**: `packages/demo/src/pages/components/DemoTextareaAutosizePage.vue` (`/component-textarea-autosize`)
- **Матрица окружений**: Chromium (Blink, поддерживает `field-sizing: content`), WebKit (Safari engine, fallback `--sys-field-sizing-none: '--YES--'` + `ResizeObserver`), встроенный браузер (baseline); Firefox (`⚠️` если недоступен).

## VIS — Визуальный рендеринг
- `TC-VIS-001` (P0): Управляемый `D1TextareaAutosize` (`autosize: true`) увеличивается по высоте при добавлении строк (`Append Line`) и сжимается при сокращении (`Set Short Text`, `Clear`).
- `TC-VIS-002` (P1): Варианты высоты `height` (`xs`, `sm`, `md`, `lg`, `xl`, `auto`) и сравнение `autosize: false` (фиксированный по `rows: 3`) vs динамическое переключение `Toggle Autosize`.
- `TC-VIS-003` (P2): Тёмная тема (`.d1-dark`).

## INT — Функциональное поведение и цепочки пользовательского ввода
- `TC-INT-001` (P0): Реальный пользовательский ввод в браузере в поле отслеживания событий (`@input`): ввод многострочного текста (`Enter`), замена выделения, вставка текста, удаление (`Backspace`/`Delete`), очистка и повторный ввод — проверка синхронизации DOM `value`, `Event Payload` и увеличения высоты поля.
- `TC-INT-002` (P0): Защищённые состояния (`disabled`, `readonly`) блокируют ввод и не увеличивают `Blocked Input Count`.
- `TC-INT-003` (P1): Публичное API `expose` (`Read getValue()`, `Focus (toFocus)`, `Set Multiline`, `Clear`) переводит фокус и возвращает актуальное значение.
- `TC-INT-004` (P1): Нативная интеграция с `<form>` (`required`, `minlength: 5`, `maxlength: 120`, Submit/Reset) и передача `inputAttrs`.
- `TC-INT-005` (P1): Перерасчёт высоты при изменении ширины контейнера (`Width 200px` ↔ `Width 600px`) в секции `Container Resize & Field Manipulations`.
- `TC-INT-006` (P1): Жизненный цикл (`v-if` размонтирование и повторный монтаж через `Toggle Mount`).

## BND — Граничные случаи и безопасность
- `TC-BND-001` (P1): `""`, `undefined`, `"0"`, `"   "`, многострочный ввод, Unicode (`Привет · Học tiếng Việt · 🚀✨`), XSS (`<img src=x onerror=alert(1)>`) и узкий контейнер (`240px`) с длинным неразрывным токеном.

## RSP — Адаптивность
- `TC-RSP-001` (P1): Отсутствие горизонтального переполнения страницы на `1440×900`, `768×1024`, `375×812`.

## A11Y — Доступность
- `TC-A11Y-001` (P1): `aria-labelledby`, `aria-describedby`, `aria-required`, `aria-invalid` на `<textarea>` и `aria-hidden="true"` на измерительном клоне `.d1-textareaAutosize__clone` (в WebKit также проверка отсутствия дублирования атрибутов).

## LOG — Здоровье runtime
- `TC-LOG-001` (P0): `0` `console.error`, `0` `pageerror`, `0` failed requests.
