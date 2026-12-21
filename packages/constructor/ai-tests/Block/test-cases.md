# Test Cases: `D1Block` (`Block`)

- **Целевой компонент:** [D1Block.vue](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/Block/D1Block.vue) / [Block](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Block)
- **Демо-страница:** `http://localhost:3001/component-block` ([DemoBlockPage.vue](file:///Users/tung/Documents/GitHub/dxt-ui/packages/demo/src/pages/components/DemoBlockPage.vue))

## VIS — Визуальный рендеринг
- `[TC-VIS-001]` Базовый рендеринг Light / LTR, проверка `Back` (`size="xs"`, отступ `16px`) и `D1Section description`.
- `[TC-VIS-002]` Тёмная тема (`html.d1-dark`).
- `[TC-VIS-003]` RTL-режим (`html[dir="rtl"]`).

## INT — Интерактивность и состояния
- `[TC-INT-001]` Полиморфный корневой тег (`div`/`section`/`article`/`aside`) и уровень заголовка (`h1`..`h6`).
- `[TC-INT-002]` Иконки и состояния (`iconTurn`, `iconHide`, `selected` `star` ↔ `favorite`, `icon=null`).
- `[TC-INT-003]` Все слоты (`#headline`, `#label`, `#caption`, `#trailing`, `#description`, `#default`) и клик `Edit`.
- `[TC-INT-004]` Составные интеграции (`D1Badge` + `D1Bleed` + `D1Alert`), каскадный контекст `area` (`block` / `compact`), `v-if` lifecycle.

## BND — Граничные случаи и безопасность
- `[TC-BND-001]` Пустой блок, пробельные пропсы (нет `.d1-block__body`), слот без шапки, `0`, `-42`, `99.95`, `-12.5`, длинный токен, Unicode, XSS, узкий `280px`.

## RSP — Адаптивность
- `[TC-RSP-001]` Планшет `768×1024`.
- `[TC-RSP-002]` Мобильный `375×812`.
- `[TC-RSP-003]` Узкий мобильный `320×568`.

## A11Y — Доступность
- `[TC-A11Y-001]` `role="region"`, `aria-labelledby`, `aria-describedby`, `Tab` и размер кнопок `>= 24×24px`.

## LOG — Состояние рантайма
- `[TC-LOG-001]` Консоль и сеть (`50` запросов, `0` ошибок).
