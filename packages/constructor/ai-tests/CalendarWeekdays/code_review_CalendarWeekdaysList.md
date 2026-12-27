# Код-ревью: `CalendarWeekdaysList.ts`

## 1. Резюме и оценка качества

- **Файл**: `packages/constructor/src/constructors/CalendarWeekdays/CalendarWeekdaysList.ts`
- **Итоговая оценка**: **A (96 → 100 / 100)**
- **Статус**: Fast Track (0 `P0`, 0 `P1`, 1 `P2` исправлено на месте)

| Категория | Оценка | Комментарий |
| :--- | :---: | :--- |
| Architecture & Modularity | A | Компактный класс расчёта и ротации локализованных дней недели. |
| Dependencies & Usages | A | Использует `Datetime`, `GeoIntl`, `GeoRef` из `@dxtmisha/functional`. |
| Modernity vs Legacy | A | `get` для простых прокси (`locale`, `firstDayOfWeek`), `computed` для массива `items`. |
| Component / Class / Hook Design | A | Порядок членов и методов соблюдён. |
| Security | A | Безопасное использование `Intl` и `Map`. |
| Accessibility & ARIA | A | Вычисляет `fullLabel` (`long`) для `aria-label` каждой ячейки заголовка. |
| SSR & Isomorphism | A | Детерминированная опорная дата `'2026-01-01'` для `getFirstDayCode()`. |
| Memory Safety | A | Нет утечек или глобальных мутаций. |
| Bugs & Edge Cases | A | Корректный fallback `longByWeekday.get(item.value) ?? item.label` и явный `weekdays` override. |
| Unit Tests | A | `CalendarWeekdaysList.test.ts` проходит. |
| Project Rules | A | Двуязычный TSDoc, без `any`. |

## 2. Применённые немедленные исправления (`P2` и неповеденческие `P1`)

- **`CalendarWeekdaysList.ts:52-72`** (`P2`, light optimization & dead guard): Убраны два промежуточных `.filter(item => item.value !== undefined)` перед циклами `for...of`, которые уже содержали ту же проверку `if (item.value !== undefined)`.

```diff
-    const shortItems = intl.weekdays(format).filter(item => item.value !== undefined)
-    const longItems = intl.weekdays('long').filter(item => item.value !== undefined)
+    const shortItems = intl.weekdays(format)
+    const longItems = intl.weekdays('long')
```

- **Проверка тестами**: `CalendarWeekdaysList.test.ts` (и весь `CalendarWeekdays`) перезапускается после Wave 1 правок.

## 3. Детальные замечания (`P0`–`P3`)

Замечаний нет.
