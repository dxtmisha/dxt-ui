# Test Cases: `D1Breadcrumbs` (`Breadcrumbs`)

- **Целевой компонент:** [D1Breadcrumbs.vue](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/Breadcrumbs/D1Breadcrumbs.vue) / [Breadcrumbs](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Breadcrumbs)
- **Демо-страница:** `http://localhost:3001/component-breadcrumbs` ([DemoBreadcrumbsPage.vue](file:///Users/tung/Documents/GitHub/dxt-ui/packages/demo/src/pages/components/DemoBreadcrumbsPage.vue))

## VIS — Визуальный рендеринг
- `[TC-VIS-001]` Базовый рендеринг Light / LTR (иконки, состояния, back mode).
- `[TC-VIS-002]` Тёмная тема (`html.d1-dark`).
- `[TC-VIS-003]` RTL-режим (`html[dir="rtl"]`).

## INT — Интерактивность и состояния
- `[TC-INT-001]` Локализованный `aria-label` (`textBreadcrumb`: строка / кастомная / функция).
- `[TC-INT-002]` Общие `itemAttrs` и динамические мутации списка (`Add Step`, `Remove Last`, `Reset Trail`).
- `[TC-INT-003]` События `click` / `clickLite`, блокировка `disabled`/`readonly`, `Skeleton`, `v-if` lifecycle.

## BND — Граничные случаи и безопасность
- `[TC-BND-001]` Пустой компонент, пустой массив, `0`, `-5`, `2.5`, `A`, пробелы, Unicode/emoji, XSS, узкий `260px`.

## RSP — Адаптивность
- `[TC-RSP-001]` Планшет `768×1024`.
- `[TC-RSP-002]` Мобильный `375×812`.
- `[TC-RSP-003]` Узкий мобильный `320×568`.

## A11Y — Доступность
- `[TC-A11Y-001]` `<nav aria-label="...">`, `aria-current="page"`, `aria-hidden="true"`, клавиатура `Enter`, `height >= 24px`.

## LOG — Состояние рантайма
- `[TC-LOG-001]` Консоль и сеть (`50` запросов, `0` ошибок).
