# Code review: TabItem.ts (зависимость)

## 1. Executive Summary & Quality Score
**P1 исправлен по решению разработчика** (добавлен проп `tabindex`). Оценка до исправления: **C, 79/100**, `initial 87`, потолок C по рубрике.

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
No automated fixes required (code is originally clean).

## 3. Detailed Findings
### P1. `TabItem.ts`, геттеры `aria` и `binds`: одиночный элемент недоступен с клавиатуры
`tabindex: -1` задан безусловно. `TabItemDesign.initRender` делает `mergeProps(this.getAttrs(), this.item.binds)`, поэтому атрибут `tabindex` снаружи перекрывается.

Трасса: `<D1SegmentControlItem href="#segment-anchor" />` вне `SegmentControl` → `TabItem.aria` → `tabindex="-1"` → Tab пропускает ссылку (проверено в Chrome и Firefox). Ожидается (WCAG 2.1.1): до ссылки или кнопки можно дойти клавиатурой.

Предлагаемая правка, заморожена до решения (меняет контракт, затрагивает Tabs и SegmentControl):
```diff
-      tabindex: -1,
+      tabindex: this.props.tabindex ?? -1,
```
и соответствующее поле `tabindex` в `props.ts`.
