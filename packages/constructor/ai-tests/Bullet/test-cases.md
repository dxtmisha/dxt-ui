# Test Cases: `D1Bullet` (`Bullet`)

- **Целевой компонент:** [D1Bullet.vue](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/Bullet/D1Bullet.vue) / [Bullet](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Bullet)
- **Демо-страница:** `http://localhost:3001/component-bullet` ([DemoBulletPage.vue](file:///Users/tung/Documents/GitHub/dxt-ui/packages/demo/src/pages/components/DemoBulletPage.vue))

## VIS — Визуальный рендеринг
- `[TC-VIS-001]` Базовый рендеринг Light / LTR (список, HTML-форматирование, `.demo-bullet-custom`).
- `[TC-VIS-002]` Тёмная тема (`html.d1-dark`).
- `[TC-VIS-003]` RTL-режим (`html[dir="rtl"]`).

## INT — Интерактивность и состояния
- `[TC-INT-001]` Локальный RTL, `Add Item`, `Remove Last`, `Reset List`.
- `[TC-INT-002]` HTML-парсинг и санитизация XSS (`<script>`, `onerror`, `javascript:`).
- `[TC-INT-003]` `itemAttrs` (`size: sm/md/lg`, `palette: blue/green/red`), слот `#default`, `Skeleton`, `v-if` lifecycle.

## BND — Граничные случаи и безопасность
- `[TC-BND-001]` Пустые компоненты/массив/строки, `0`, `-15`, `99.5`, `A`, пробелы, Unicode/emoji, XSS-строка, узкий `240px`.

## RSP — Адаптивность
- `[TC-RSP-001]` Планшет `768×1024`.
- `[TC-RSP-002]` Мобильный `375×812`.
- `[TC-RSP-003]` Узкий мобильный `320×568`.

## A11Y — Доступность
- `[TC-A11Y-001]` Семантический `<ul>` с `aria-label` и `<li>`.

## LOG — Состояние рантайма
- `[TC-LOG-001]` Консоль и сеть (`50` запросов, `0` ошибок).
