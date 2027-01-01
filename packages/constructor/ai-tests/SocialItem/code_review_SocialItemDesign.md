# Код-ревью: SocialItemDesign.tsx

Дата: 2027-01-01

## 1. Итог и оценка

**A (96) → A (100) после исправления**

| Категория | Оценка |
| --- | --- |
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

## 2. Исправления

### P2, доступность — `src/constructors/SocialItem/SocialItemDesign.tsx:102`
Переданные вызывающим `aria-label` и `rel` затирались вычисленными (видно в демо: «Source code» озвучивался как «GitHub»; `rel="me"` терялся).

```diff
-        this.getAttrs(),
-        this.item.binds,
+        this.item.binds,
+        this.getAttrs(),
```
Тест: `SocialItemDesign.test.ts`, проходит.

Добавлен рендер скрытого названия `renderName` (см. `code_review_SocialItem.ts.md`).

## 3. Замечания

Открытых замечаний нет.
