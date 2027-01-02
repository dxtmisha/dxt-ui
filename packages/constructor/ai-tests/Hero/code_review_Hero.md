# Код-ревью: `Hero.ts`

## 1. Резюме и оценка

Оценка: **A (100/100)** (до исправлений 92). Оркестратор первого экрана: надзаголовок, заголовок, описание, действия, медиа.

| Категория | Оценка | Комментарий |
|---|---|---|
| Architecture & Modularity | A | Все зависимости в `constructorItems`, создаются лениво. |
| Dependencies & Usages | A | Только существующие Include-классы, циклов нет. |
| Modernity vs Legacy | A | Устаревших приёмов нет. |
| Component / Class / Hook Design | A | Порядок членов соблюдён. |
| Security | A | Сырого HTML нет. |
| Accessibility & ARIA | A | `aria-labelledby` / `aria-describedby`, `h1` по умолчанию. |
| SSR & Isomorphism | A | Без обращений к `window` и `document`, проверено SSR-тестом. |
| Memory Safety | A | Своих слушателей и таймеров нет. |
| Bugs & Edge Cases | A | Проверены `0` и пустая строка в `headline`, пустой контент. |
| Unit Tests | A | `Hero.unit.test.ts`, `Hero.test.ts`. |
| Project Rules | A | `any` и сокращений нет. |

## 2. Применённые исправления (`P2`)

- Картинка рендерилась не тегом `<img>`, а фоном: для первого экрана это хуже для SEO и SSR. Передаётся `tagImg: true` базовым значением, `imageAttrs` может его отменить. Тест: `renders the picture as a real image tag unless imageAttrs says otherwise`.
- Скелетон кнопок: общие `buttonAttrs` заменяли значения по умолчанию дизайн-компонента. Флаг ставится на элементы списков (`ActionsInclude.getSkeletonProps`, общий с `Result`).
- Добавлен `isMediaFirst()`, чтобы порядок DOM совпадал с раскладкой.

## 3. Замечания (`P3`)

Исправлены:
- `Result` заменял общие атрибуты кнопок в режиме скелетона: теперь использует тот же `ActionsInclude.getSkeletonProps`.
- При `align="center"` и `actionsSecondary` кнопки прижимались к началу: блок `Actions` сжимается по содержимому и центрируется (`style.scss`).
- `tag="div"` получал запрещённый ARIA `aria-labelledby` (axe `aria-prohibited-attr`): ссылка на заголовок ставится только не-`div` корню, `aria-describedby` остаётся.
