# Test Cases: `D1BreadcrumbItem` (`BreadcrumbItem`)

- **Целевой компонент:** [D1BreadcrumbItem.vue](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/BreadcrumbItem/D1BreadcrumbItem.vue) / [BreadcrumbItem](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/BreadcrumbItem)
- **Демо-страница:** `http://localhost:3001/component-breadcrumb-item` ([DemoBreadcrumbItemPage.vue](file:///Users/tung/Documents/GitHub/dxt-ui/packages/demo/src/pages/components/DemoBreadcrumbItemPage.vue))

## VIS — Визуальный рендеринг
- `[TC-VIS-001]` Базовый рендеринг Light / LTR (все форматы ссылок, иконки, кастомные стрелки).
- `[TC-VIS-002]` Тёмная тема (`html.d1-dark`).
- `[TC-VIS-003]` RTL-режим (`html[dir="rtl"]`) с зеркалированием стрелок.

## INT — Интерактивность и состояния
- `[TC-INT-001]` Переключатели `disabled`, `readonly` (`<a>` → `<span>`, `aria-current="page"`), `back` (смена стрелки и `order: 2/4/6`).
- `[TC-INT-002]` События `click` / `clickLite` и блокировка кликов на `disabled` / `readonly`.
- `[TC-INT-003]` Expose API (`getValue`, `getDetail`), `Skeleton` и `v-if` lifecycle.

## BND — Граничные случаи и безопасность
- `[TC-BND-001]` `0` (readonly), `-42`, `3.14`, `A`, слоты, пустые значения, Unicode/emoji, XSS, узкий контейнер `220px`.

## RSP — Адаптивность
- `[TC-RSP-001]` Планшет `768×1024`.
- `[TC-RSP-002]` Мобильный `375×812`.
- `[TC-RSP-003]` Узкий мобильный `320×568`.

## A11Y — Доступность
- `[TC-A11Y-001]` `label-id`, `aria-label`, `role="link"` + `tabindex="0"`, клавиатура `Enter` / `Space`, `aria-hidden="true"` на стрелке, размеры целей нажатия.

## LOG — Состояние рантайма
- `[TC-LOG-001]` Консоль и сеть (`50` запросов, `0` ошибок).
