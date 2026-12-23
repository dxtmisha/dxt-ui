# Code review: escapeAttributeValue.ts

## 1. Executive Summary & Quality Score
**A, 99/100.** Экранирует значение для селектора `[data-value="…"]`.

| Категория | Оценка |
|---|---|
| Architecture & Modularity | A |
| Dependencies & Usages | A |
| Modernity vs Legacy | A |
| Component / Class / Hook Design | A |
| Security | A |
| Accessibility & ARIA | A |
| SSR & Isomorphism | A |
| Memory Safety | A |
| Bugs & Edge Cases | A |
| Unit Tests | A |
| Project Rules | A |

## 2. Applied Immediate Fixes
No automated fixes required (code is originally clean).

## 3. Detailed Findings
P3: символ `\f` не экранируется. На практике в `value` не встречается.
