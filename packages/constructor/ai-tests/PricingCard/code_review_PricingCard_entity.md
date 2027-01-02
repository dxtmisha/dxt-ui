# Code review: PricingCard (сущность целиком)

## 1. Итог и оценка

Оценка: **A (75 → 99)**

| Категория | Оценка |
|---|---|
| Architecture & Modularity | A |
| Dependencies & Usages | A |
| Modernity vs Legacy | A |
| Component / Class / Hook Design | A |
| Security | A |
| Accessibility & ARIA | A |
| SSR & Isomorphism | A |
| Memory Safety | A |
| Bugs & Edge Cases | A |
| Unit Tests | A |
| Project Rules | A |

## 2. Исправления (P1–P3)

- **P1** `packages/d1 D1FeatureCard.vue, D1PricingCard.vue` — не были импортированы `inArray` и `propsValues`: компонент падал с `ReferenceError`.
- **P1** `packages/d1 D1PricingCard.vue` — Badge был absolute и выступал за карточку: на 360px появлялся горизонтальный скролл. Передан `overlap: static`.
- **P2** `PricingCard/style.scss` — при старой цене период «/ year» переносился после скидки; теперь стоит рядом с ценой.
- **P3** `PricingCard/style.scss` — при `align=center` перенесённая возможность центрировалась отдельно от иконки.
- **P3** `packages/d1 PricingCard/properties.json` — метка над названием смещала выделенный тариф относительно соседних; теперь в одной строке.

Проверка: 10084 теста конструктора пройдены, `vue-tsc` чистый, stories обоих компонентов 10/10.

## 3. Замечания и открытые вопросы

- **P3** `PricingCard/style.scss` — визуальный порядок старой цены и скидки отличается от порядка в DOM (период читается после них).

## Повторное ревью (2027-01-02)

Логика (`.ts`, `.tsx`) после прошлого ревью не менялась, новых замечаний по ней нет. Оценка: **A (93 → 99)**.

Исправлено (P2):

- `PricingCard/style.scss` — селектор по подстроке `[class*='__old']` заменён на точные BEM-классы Price.
- `PricingCard/style.scss` — убрано переопределение `justify-content` у вложенного Actions.
- `d1 PricingCard/properties.json` — акцентная рамка `featured` переведена на `palette-border`.

Открыто (P3):

- При `align=center` кнопки сужаются по тексту, хотя `D1PricingCard` задаёт `align: block`.
- Цвет значка задаётся из родителя (`& .??__item > :first-child`), а не свойствами значка.
- Используется `palette-color`, но нет `"@@palette": "{palette}"`; добавление даёт новое публичное свойство `palette`.
- Порядок старой цены и скидки меняется стилями родителя; правильнее свойство в Price.
- `getActionsBinds()` повторяется в FeatureCard и PricingCard.
