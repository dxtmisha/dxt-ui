# Code review: сущность TabItem

## 1. Executive Summary & Quality Score
**P1 из `TabItem.ts` исправлен** (проп `tabindex`). Оценка до исправления: C, 79/100.

| Категория | Оценка |
|---|---|
| Architecture & Modularity | A |
| Dependencies & Usages | A |
| Modernity vs Legacy | A |
| Component / Class / Hook Design | A |
| Security | A |
| Accessibility & ARIA | **C** |
| SSR & Isomorphism | A |
| Memory Safety | A |
| Bugs & Edge Cases | B |
| Unit Tests | A |
| Project Rules | A |

## 2. Applied Immediate Fixes
- `props.ts`, P2, Project Rules: удалён осиротевший комментарий `/** Style / Стили */`. Тесты: 82/82.
```diff
-    /** Style / Стили */
     /** HTML tag for the tab item / HTML-тег для элемента вкладки */
```

## 3. Detailed Findings
- ✅ P1 исправлен (проп `tabindex`): недоступность с клавиатуры, см. `code_review_TabItem.ts.md`.
- ✅ P2 исправлен (2026-12-25, `badge` `aria-labelledby` + `TabItemDesign.tsx` пробел): в `TabItem.ts` видимый текстовый/ariaLabel-бейдж (`badgeIdDefault = getElementId()`, с учётом `badgeAttrs.id`/`badge.id`) добавляется в `aria-labelledby` к `labelId`, а в `TabItemDesign.tsx` между `label` и `badge` выводится пробельный узел (`0` нарушений `label-content-name-mismatch` в Chromium, Firefox и WebKit на `D1TabsNavigation` и `D1SegmentControl`).
- ✅ P3 исправлено: `style.scss` отключает переход индикатора при `prefers-reduced-motion`.
