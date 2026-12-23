# Код-ревью сущности: `Accordion`

- **Директория:** `packages/constructor/src/constructors/Accordion/`
- **Ревизия:** `19d66d009` + незакоммиченные исправления
- **Дата:** 2026-12-23
- **Статус:** **PASSED (`A — 95/100`)**: `0` `P0`, `0` `P1`, `0` `P2`

## 1. Резюме и оценка

Открытие, группы, `v-model`, `expose`, события клика и ARIA-связи работают. Оба `P1` исправлены.

| Категория | Оценка | Комментарий |
| --- | --- | --- |
| Architecture & Modularity | A | Без замечаний |
| Dependencies & Usages | A | Без замечаний |
| Modernity vs Legacy | A | Без замечаний |
| Component / Class / Hook Design | A | Без замечаний |
| Security | A | Инъекций в DOM нет |
| Accessibility & ARIA | A | Заголовок включается пропом `headingLevel` |
| SSR & Isomorphism | A | SSR-тесты проходят |
| Memory Safety | A | Наблюдатели и реестр групп очищаются |
| Bugs & Edge Cases | A | Открытых дефектов нет |
| Unit Tests | A | `constructor` и `d1`: `7195/7195` |
| Project Rules | A | ESLint без ошибок |

## 2. Применённые исправления

- `Accordion.ts`, `AccordionHead.ts`, `EventClickInclude.ts`: `P1-1`, `P1-2`, `aria-disabled`. Подробности: [code_review_AccordionHead.md](./code_review_AccordionHead.md).
- Демо-кейс `Interactive Header Content` в `DemoAccordionPage.vue`.

## 3. Замечания

- Заголовок: добавлен необязательный проп `headingLevel` (`1`–`6`), `MotionTransform` оборачивает шапку в `role="heading"`; без пропа разметка прежняя. Проверено в Chrome и iOS Safari. `P3`: [AccordionDesign](./code_review_AccordionDesign.md) (`getAttrs()` на внутреннем элементе).

## Регрессионное ревью (2026-12-23)

Новых `P0`–`P2` нет. Изменения поведения и API после исправлений:

- `P3`: у конструктора `AccordionHead` убран второй аргумент `event`: `(props, event, slots)` → `(props, slots)`. Свой подкласс или прямой `new AccordionHead` со старой сигнатурой нужно обновить; в репозитории таких мест нет, кроме обновлённых тестов.
- `P3`: компоненты на `Field` больше не эмитят `click` по `Enter`/`Space`, набранным в их поле ввода (следует из `isTargetControl`; выведено из кода, отдельно не измерялось).

## Регресс после пересборки (2026-12-23)

- Исправлено по согласованию: кнопка шапки получает `aria-labelledby` и `aria-describedby` (`MotionTransform.bindsHead`), имя кнопки и заголовка теперь только название. Проверено в Chrome и iOS Safari.
- Исправлено: отключённая шапка называется по названию и поясняется описанием (`AccordionHead.getBindsDisabled`). Проверено в Chrome.
- [MotionTransformDesign](./code_review_MotionTransformDesign.md): `P3` о пересоздании шапки при смене `headingLevel`.
- `Accordion.ts`, `AccordionGroup.ts`, `AccordionHead.ts`: новых замечаний нет.

## Проверки

- `vitest` (`packages/constructor`, `packages/d1`): `875` файлов, `7195/7195`.
- ESLint (`Accordion`, `EventClickInclude`): без ошибок.
- `vue-tsc` для `constructor`: без ошибок.
- Визуальное тестирование: [test-report.md](./Accordion/test-report.md).
