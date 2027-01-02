# Code review: FeatureCard (сущность целиком)

## 1. Итог и оценка

Оценка: **A (88 → 100)**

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

- **P1** `style.scss, FeatureCard.ts` — у иллюстрации бокс был 0×0: картинка (absolute) растягивалась на всю карточку и закрывала заголовок. Добавлен класс состояния `--image`, `isImage()` и переменная `imageAspectRatio`.
- **P1** `packages/d1 D1FeatureCard.vue, D1PricingCard.vue` — не были импортированы `inArray` и `propsValues`: компонент падал с `ReferenceError`.
- **P3** `FeatureCardDesign.tsx` — иконка пропадала в скелетоне: медиа без текста теперь заливается фоном.
- **P3** `packages/d1 FeatureCard/properties.json` — при фокусе было две рамки (нативная на ссылке и на карточке); осталась рамка карточки.

Проверка: 10084 теста конструктора пройдены, `vue-tsc` чистый, stories обоих компонентов 10/10.

## 3. Замечания и открытые вопросы

Открытых замечаний нет.

## Повторное ревью (2027-01-02)

Логика (`.ts`, `.tsx`) после прошлого ревью не менялась. Оценка: **A (95 → 100)**.

Исправлено (P2):

- `FeatureCard/style.scss` — убрано переопределение `justify-content` у вложенного Actions.

Открыто (P3):

- Используется `palette-color`, но нет `"@@palette": "{palette}"`; добавление даёт новое публичное свойство `palette`.
- `getActionsBinds()` повторяется в FeatureCard и PricingCard.
