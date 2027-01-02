# Код-ревью: `HeroDesign.tsx`

## 1. Резюме и оценка

Оценка: **A (98/100)** (до исправлений 93).

| Категория | Оценка | Комментарий |
|---|---|---|
| Architecture & Modularity | A | Отрисовка разделена на `render*`-методы. |
| Dependencies & Usages | A | `mergeProps`, `getRootBindings`. |
| Modernity vs Legacy | A | `toBind` не используется. |
| Component / Class / Hook Design | A | Пустые обёртки без содержимого не создаются. |
| Security | A | Сырого HTML нет. |
| Accessibility & ARIA | A | Порядок чтения и фокуса совпадает с видимым. |
| SSR & Isomorphism | A | Разметка детерминирована. |
| Memory Safety | A | Эффектов нет. |
| Bugs & Edge Cases | A- | См. раздел 3. |
| Unit Tests | A | `HeroDesign.test.ts`, `Hero.test.ts`, `Hero.ssr.test.ts`. |
| Project Rules | A | Соответствует правилам конструкторов. |

## 2. Применённые исправления (`P2`)

- `initRender`: при `mediaPosition` `start` и `top` медиа стояло после содержимого и переставлялось CSS `order`. Видео или карусель в слоте `#media` получали фокус не в том порядке (WCAG 2.4.3). Теперь медиа рендерится первым.

## 3. Замечания (`P3`)

- Исправлено: пустая обёртка слота (`v-if` внутри) занимала место. Скрывается через `:empty`; фоновые цвета `D1Hero` действуют только при непустом медиа.
