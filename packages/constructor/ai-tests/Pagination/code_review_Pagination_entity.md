# Код-ревью: Pagination (сущность целиком)

## 1. Итог и оценка
**Оценка: A — 96/100. Открытых P0 и P1 нет, один P3.**

| Категория | Оценка |
| --- | --- |
| Архитектура и модульность | A |
| Зависимости и использование | A |
| Современность | A |
| Дизайн компонента | A |
| Безопасность | A |
| Доступность и ARIA | A |
| SSR | A (unit-тесты) |
| Память | A |
| Ошибки и граничные случаи | A |
| Unit-тесты | A (`constructor` и `d1`: 7473/7473) |
| Правила проекта | A |

## 2. Применённые исправления
Раньше: зеркальные стрелки в RTL и имя кнопки строк ([PaginationButton](./code_review_PaginationButton.md)), сохранение клавиатурного фокуса ([FocusDirectionInclude](./code_review_FocusDirectionInclude.md)).

Затем закрыты три P1 и один P3:
- P1: страница вне диапазона после смены строк или `count` переносится на последнюю, компонент шлёт `update:value` и `update:modelValue`. При `count=0` страница не меняется.
- P1: при `hideIfOne` компонент с меню строк остаётся, пока в меню есть значение меньше `count`.
- P1: кнопки стали обычными Tab-остановками, `focusDirection` и `tabindex` с корня убраны. **Изменение поведения:** стрелки больше не перемещают фокус, ключ `focusDirection` из `constructors` удалён.
- Фокус не теряется, когда нажатая кнопка отключается (`Last`, `First`): он переходит на текущую страницу.
- P3: без `rows` на странице 10 элементов (было 1).
- P3: на экранах уже `sm` кнопки навигации имеют минимальную ширину 32px без зазоров, `Last` не переносится.

## 3. Находки
Повторное ревью всех файлов нашло и исправило:
- P1: гонка `count` и `value` (см. [Page](./code_review_PaginationPage.md)).
- P2: play-тест в `D1Pagination.stories.ts` и описание в `wikiDescriptionsPagination.ts` всё ещё описывали удалённую навигацию стрелками. Переписаны под текущее управление; play-тест в Storybook не запускался.

Управление с клавиатуры снова на `FocusDirectionInclude`, но перенесено с корня на панель кнопок страниц (`role="toolbar"`), а кнопки получили `id`, чтобы `aria-activedescendant` мог на них ссылаться. Скринридером не проверено.

Открыто:
- P3: в `d1/.../Pagination/styleToken.scss` остался стиль `&:focus-visible` корня, который больше не получает фокус.

Вне ревью кода: контраст текущей страницы в тёмной теме d1 — 3.78:1 (`TC-A11Y-007`).

Проверки: ESLint и `vue-tsc` пакета constructor без ошибок, сборка проходит. В `D1Pagination.stories.ts` остаются 23 ошибки ESLint `await-interactions`, они были и до правок.

Отчёты по файлам: [Pagination](./code_review_Pagination.md), [Page](./code_review_PaginationPage.md), [MenuRows](./code_review_PaginationMenuRows.md), [Event](./code_review_PaginationEvent.md), [Button](./code_review_PaginationButton.md), [Design](./code_review_PaginationDesign.md), [FocusDirectionInclude](./code_review_FocusDirectionInclude.md), [Active](./code_review_FocusDirectionActive.md), [Coordinates](./code_review_FocusDirectionCoordinates.md).
