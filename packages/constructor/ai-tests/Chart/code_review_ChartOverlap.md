# Код-ревью: `ChartOverlap.ts`

## 1. Итог и оценка

**Оценка: A (98 → 100)**. Файл: [ChartOverlap.ts](../../src/constructors/Chart/ChartOverlap.ts). Дата: 2026-12-31.

| Категория | Оценка |
| --- | :---: |
| Architecture & Modularity | A |
| Dependencies & Usages | A |
| Modernity vs Legacy | A |
| Component / Class / Hook Design | A |
| Security | N/A |
| Accessibility & ARIA | A |
| SSR & Isomorphism | A |
| Memory Safety | A |
| Bugs & Edge Cases | A |
| Unit Tests | A |
| Project Rules | A |

Этот файл и `ChartFocus.ts` не образуют одну сущность (общих типов и импортов друг друга нет), поэтому отдельный отчёт по сущности не делался.

## 2. Применённые исправления

- **P2, крайний случай.** `labelCollisionGap` со значением `NaN` или `Infinity` скрывал почти все подписи. Теперь берётся значение по умолчанию `2`.
- **P3, пространственная сетка убрана по решению разработчика.** Около 200 подписей она была медленнее простого перебора, а выигрыш начинался с сотен и тысяч. Проверка пересечений вернулась к прежней.

Нерешённых находок `P0`–`P3` нет.
