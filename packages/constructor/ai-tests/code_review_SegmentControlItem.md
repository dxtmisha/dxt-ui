# Code review: сущность SegmentControlItem

## 1. Executive Summary & Quality Score
**A, `initial 83 → post-fix 98`.** Vitest (SegmentControlItem, TabItem, SegmentControl) 82/82, ESLint чисто.

| Категория | Оценка |
|---|---|
| Architecture & Modularity | A |
| Dependencies & Usages | B |
| Modernity vs Legacy | A |
| Component / Class / Hook Design | A |
| Security | A |
| Accessibility & ARIA | A (свои стили), унаследованное см. TabItem |
| SSR & Isomorphism | A |
| Memory Safety | A |
| Bugs & Edge Cases | A |
| Unit Tests | B (стили тестами не покрыты) |
| Project Rules | A |

## 2. Applied Immediate Fixes
### P1 (без изменения логики). `style.scss`: в forced colors выбранный сегмент не виден
**Правка отменена по решению разработчика: принудительная стилизация в конструкторе не нужна. Замечание не исправлено.**
Трасса: `forced-colors: active` → фон `::before` заменяется системным → выбранный и обычный сегменты одинаковы. Скриншоты: `SegmentControlItem/screenshots/TC-A11Y-003-forced-colors.png` → `-fixed.png`.
```diff
+      @include ui.mediaForcedColors {
+        outline-style: solid;
+        outline-width: 2px;
+        outline-offset: -2px;
+        outline-color: CanvasText;
+      }
```
(внутри `&--selected::before`)

### P2. `style.scss`: ширина индикатора не анимировалась
`width: 100%` перекрывал `item.sys.width`, который пишет `TabsNavigationIndicator`.
```diff
-    width: 100%;
+    width: #{ui.v('?item.sys.width', 100%)};
...
       left: 0;
+      width: 100%;
```
Проверка: CSS компилируется; те же правила, вставленные в демо, дают плавное 365 → 384px. D1 не пересобирался.

## 3. Detailed Findings
- ✅ P3 исправлено: `mixinTabItem` отключает переход индикатора при `prefers-reduced-motion`.
- Зависимости `EnabledInclude` и `EventClickInclude` менялись после записи в `ai-review.md`: прочитаны, замечаний нет, отдельные отчёты не переписывались.

### Вне сущности (в оценку не входит)
- ✅ Исправлено: `TabsNavigationControl` слушает `focusin`/`focusout`, стрелки работают и после клика мышью.
- ✅ Исправлено: `TabsNavigation` задаёт `aria-activedescendant` на `tablist`.
- `Cell/style.scss`: `ui.outlineColor(Highlight)`, вероятно, даёт невалидный `rgba()`; в Cell не проверялось.
- D1: `Selected + Disabled` исправлен в `d1/.../properties.json` (выглядит как `Disabled`); бейдж на выбранном сегменте того же цвета, что индикатор.
- iOS Safari: дорожка `SegmentControl` выше сегментов, снизу остаётся зазор.
- D1: SVG-значки через mask (например `check`) в отключённом элементе остаются чёрными (`rgb(2, 6, 23)` без прозрачности), шрифтовые значки бледнеют. От выбранности не зависит.
