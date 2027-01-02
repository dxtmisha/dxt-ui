# Код-ревью сущности: `Hero`

## 1. Резюме и оценка

Оценка: **A (99/100)**. Блок первого экрана страницы.

Пофайловые отчёты: [code_review_Hero.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/Hero/code_review_Hero.md), [code_review_HeroDesign.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/Hero/code_review_HeroDesign.md).

| Категория | Оценка | Комментарий |
|---|---|---|
| Architecture & Modularity | A | Стандартная структура конструктора. |
| Dependencies & Usages | A | `Actions`, `Image`, `Skeleton`, общие Include-классы. |
| Modernity vs Legacy | A | Перенос колонок на flex без брейкпоинтов. |
| Component / Class / Hook Design | A | Внутреннее состояние `--media` не вынесено в `properties.json`. |
| Security | A | Рисков нет. |
| Accessibility & ARIA | A | Семантика и порядок чтения в порядке. |
| SSR & Isomorphism | A | Проверено. |
| Memory Safety | A | Рисков нет. |
| Bugs & Edge Cases | A- | См. раздел 3. |
| Unit Tests | A | 4 файла, 35 тестов. |
| Project Rules | A | Визуальных значений в конструкторе нет. |

## 2. Применённые исправления (`P2`)

- `style.scss`: в режиме `background` стояло `flex: 0 1 <bodyWidth>`; значение по умолчанию `none` недопустимо для `flex-basis`, и объявление отбрасывалось. Заменено на `flex-basis: 100%` и `max-width`.
- `style.scss`: `overflow: hidden` на корне обрезал бы выпадающие списки и рамки фокуса; перенесён на `__media`. `isolation` оставлен только для режима `background`.

## 3. Замечания (`P3`)

- Не дефект, контракт: значение `columnWidth` задаёт дизайн-библиотека (`D1Hero` задаёт), без него колонки не переносятся друг под друга.
