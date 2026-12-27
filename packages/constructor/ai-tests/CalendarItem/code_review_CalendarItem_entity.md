# Ревью сущности: `CalendarItem`

## 1. Резюме и оценка качества

- **Сущность**: `packages/constructor/src/constructors/CalendarItem/`
- **Состав**: `CalendarItem.ts`, `CalendarItemDesign.tsx`, `CalendarItemInclude.ts` + вспомогательные файлы (`index.ts`, `props.ts`, `types.ts`, `basicTypes.ts`, `properties.json`, `style.scss`)
- **Итоговая оценка**: **A (99 / 100)** *(регресс-ревью после правки `style.scss`)*
- **Статус**: Fast Track (0 `P0`, 0 `P1`, 0 `P2`, 0 открытых `P3`)

| Категория | Оценка | Комментарий |
| :--- | :---: | :--- |
| Architecture & Modularity | A | Полное разделение на оркестратор, Design-слой и Include-адаптер для встраивания. |
| Dependencies & Usages | A | Чистый листовой уровень (зависит только от `Ripple`, `Skeleton`, `EnabledInclude`, `calendarTypes`). |
| Modernity vs Legacy | A | Контракты строго типизированы, нет циклических импортов. |
| Component / Class / Hook Design | A | `CalendarItemSlots` возвращает `any` согласно требованию `ai-developer.md` п.9. |
| Security | A | Безопасный рендер всех пропсов и слотов. |
| Accessibility & ARIA | A | Поддержка `gridcell`, `aria-selected`, `aria-disabled`, `aria-current="date"`, `forcedColors*`, `prefers-reduced-motion`. |
| SSR & Isomorphism | A | Проверено SSR-тестом `CalendarItem.ssr.test.ts`. |
| Memory Safety | A | Нет подписок или невысвобождаемых ресурсов. |
| Bugs & Edge Cases | A | Все вспомогательные файлы согласованы между собой. |
| Unit Tests | A | 5/5 тестовых файлов проходят (`unit`, `integration`, `ssr`, `design`, `include`). |
| Project Rules | A | `style.scss` использует только `@dxtmisha/styles` миксины и `ui.v('??...')` без жёстких цветов. |

## 2. Применённые немедленные исправления (`P2` и неповеденческие `P1`)

Автоматические исправления на уровне сущности не потребовались.

## 3. Детальные замечания (`P0`–`P3`)

- **Вспомогательные файлы**: `index.ts` экспортирует все 6 модулей; `properties.json` декларирует 3 CSS-переменные (`daySize`, `dayRadius`, `borderWidth`), 3 сабкласса и 15 состояний без дизайн-токенов; `style.scss` проверен повторно после регресс-исправления: `box-sizing: border-box` на `::after`, единый RTL-безопасный отступ `calc(50% - #{ui.v('??daySize')} / 2)` для `rangeStart`/`rangeEnd` и `hoverStart`/`hoverEnd` через `ui.left`/`ui.right`, пунктирные торцы `border-inline-start/end` для невыбранных `hover`-концов и `edgeStart`/`edgeEnd`, `prefers-reduced-motion` и `forcedColors*`.
- **Интеграционное наблюдение**: `CalendarItem.ts` (A, 99), `CalendarItemDesign.tsx` (A, 99), `CalendarItemInclude.ts` (A, 99). Передача `edgeStart`/`edgeEnd` со стороны `Calendar.getItemBinds()` проверена (`Calendar.ts:328-329`). Поведение `onMouseenter` на заблокированных ячейках в `CalendarItem.ts:218-221` сохранено намеренно для непрерывности предпросмотра диапазона. Открытых `P0`–`P3` нет. Проверено: ESLint (`0` ошибок), `vue-tsc --noEmit` (`0` ошибок), Vitest (`5/5`), Storybook `D1CalendarItem` (`8/8`).
