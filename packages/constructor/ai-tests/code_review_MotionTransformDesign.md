# Код-ревью: `MotionTransformDesign.tsx`

- **Файл:** `packages/constructor/src/constructors/MotionTransform/MotionTransformDesign.tsx`
- **Ревизия:** `19d66d009` + незакоммиченный проп `headingLevel`
- **Дата:** 2026-12-23
- **Статус:** **PASSED (`A — 98/100`)**: `0` `P0`, `0` `P1`, `0` `P2`, `1` `P3`

## 1. Резюме и оценка

| Категория | Оценка | Комментарий |
| --- | --- | --- |
| Architecture & Modularity | A | Обёртка заголовка живёт там же, где создаётся шапка |
| Dependencies & Usages | A | Добавлен только `AriaStaticInclude` |
| Modernity vs Legacy | A | Без замечаний |
| Component / Class / Hook Design | A | Без пропа разметка прежняя |
| Security | A | Без замечаний |
| Accessibility & ARIA | A | `role="heading"` и `aria-level` снаружи кнопки |
| SSR & Isomorphism | A | Без обращений к браузерным API |
| Memory Safety | A | Без слушателей и таймеров |
| Bugs & Edge Cases | B | `P3` ниже |
| Unit Tests | A | Обёртка и переключение покрыты |
| Project Rules | A | ESLint и `vue-tsc` без ошибок |

## 2. Применённые исправления

Автоматические исправления не потребовались.

## 3. Замечания

- `P3`: если менять `headingLevel` между «задан» и «не задан» во время работы, шапка создаётся заново и теряет фокус и состояние содержимого. При постоянном значении не проявляется.
- Режимы без `section` (`toBody`, teleport) с `headingLevel` в браузере не проверялись.
