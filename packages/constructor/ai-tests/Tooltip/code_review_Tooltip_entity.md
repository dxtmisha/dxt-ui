# Код-ревью: сущность `Tooltip`

- **Каталог**: [Tooltip](../../src/constructors/Tooltip) (UI-обёртка: [D1Tooltip](../../../d1/src/components/Ui/Tooltip))
- **Состав**: 9 файлов с логикой, вспомогательные файлы и 11 тестовых наборов

## 1. Итог и оценка качества

- **Оценка**: **регресс: `B (85/100)` → `A (95/100)`** (первый прогон: `C (79/100)` → `A (96/100)`)
- **Вердикт**: регресс нашёл `P1` и `P2`, оба исправлены без изменения API. Открыты два `P3`.

| Категория | Оценка |
| --- | :---: |
| Architecture & Modularity | A |
| Dependencies & Usages | A |
| Modernity vs Legacy | A |
| Component / Class / Hook Design | A |
| Security | A |
| Accessibility & ARIA | B |
| SSR & Isomorphism | A |
| Memory Safety | A |
| Bugs & Edge Cases | A |
| Unit Tests | A |
| Project Rules | A |

## 2. Применённые исправления

Регресс:

| Приоритет | Что | Где |
| --- | --- | --- |
| P1 | `Tab` зацикливался, когда в элементе управления два фокусируемых элемента | `TooltipEvent.ts`, `TooltipClassesData.ts` |
| P2 | При непрерывной прокрутке подсказка отрывалась от кнопки | `TooltipOpen.ts` |

Ранее в этой задаче:

| Приоритет | Что | Где |
| --- | --- | --- |
| P1 | Подсказка застревала невидимой после быстрого увода и возврата курсора | `TooltipOpen.ts` |
| P1 | Открытие по фокусу, закрытие по `Escape` и уходу фокуса | `TooltipEvent.ts`, `TooltipOpen.ts` |
| P2 | Описание для скринридера; нет ссылок на отсутствующий элемент | `Tooltip.ts` |
| P2 | `Tab` внутрь интерактивной подсказки и обратно | `TooltipEvent.ts` |
| P2 | Тап по пустому месту в iOS | `TooltipOpen.ts` |
| P2 | Прокрутка вложенного блока | `TooltipOpen.ts`, `TooltipPosition.ts` |
| P2 | Позиция при переходе по `Tab` к кнопке за экраном (WebKit) | `TooltipEvent.ts` |
| P2 | Пропадало автоскрытие; невидимая подсказка после `disabled` | `TooltipOpen.ts` |
| P2 | Длинное слово, forced colors, reduced motion | `style.scss` |

Проверки: `constructor` + `d1` — 885 файлов, 7520 тестов; ESLint чисто; `vue-tsc -p tsconfig.app.json` без ошибок; пакеты пересобраны. Обновлены тесты `TableHeaderItemDesign` (новые поля `TooltipControlBinds`) и описание слота `control` в wiki (в регрессе дополнено про несколько фокусируемых элементов).

## 3. Открытые замечания

| Приоритет | Замечание | Отчёт |
| --- | --- | --- |
| P3 | Уход курсора закрывает подсказку у кнопки с клавиатурным фокусом (расходится с паттерном WAI-ARIA APG; явным нарушением WCAG 1.4.13 не является); исправление меняет поведение полей ввода | [TooltipEvent.ts](./code_review_TooltipEvent.md) |
| P3 | `__body` убран из `properties.json`, генерируемые файлы ждут `npm run constructor -- --name Tooltip` | [TooltipDesign.tsx](./code_review_TooltipDesign.md) |

Вне `Tooltip`: значок подсказки в `TableHeaderItem` — нефокусируемый `span` без имени, поэтому с клавиатуры до него не добраться. Это замечание к [TableHeaderItem](../../src/constructors/TableHeaderItem), не исправлялось.

### Отчёты по файлам

- [code_review_Tooltip.md](./code_review_Tooltip.md)
- [code_review_TooltipDesign.md](./code_review_TooltipDesign.md)
- [code_review_TooltipOpen.md](./code_review_TooltipOpen.md)
- [code_review_TooltipEvent.md](./code_review_TooltipEvent.md)
- [code_review_TooltipPosition.md](./code_review_TooltipPosition.md)
- [code_review_TooltipStatus.md](./code_review_TooltipStatus.md)
- [code_review_TooltipStyle.md](./code_review_TooltipStyle.md)
- [code_review_TooltipClassesData.md](./code_review_TooltipClassesData.md)
- [code_review_TooltipInclude.md](./code_review_TooltipInclude.md)
