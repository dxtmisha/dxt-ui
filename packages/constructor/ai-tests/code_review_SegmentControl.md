# Code review: SegmentControl (сущность)

## 1. Executive Summary & Quality Score
**A, 100/100 после исправлений.** Конструктор, стили, типы, свойства и токены D1 вместе.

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
### P1 без смены задуманной логики: сегменты не по центру дорожки
`src/constructors/SegmentControl/style.scss`. Корень компонента одновременно `HorizontalScroll`; `display: grid; align-items: stretch` из его стилей имели ту же специфичность и подключались позже, перебивая `flexX`. Дорожка 48px, сегмент 40px: сверху 0, снизу 8px.
```diff
-  @include ui.flexX;
+  & > * {
+    align-self: center;
+  }
```
Проверка: 4/4px во всех 9 примерах, при любом порядке стилей, Chrome, Firefox, iOS Safari.

Исправления клавиатуры описаны в `code_review_TabsNavigationControl.ts.md`.

## 3. Detailed Findings
Нет открытых.

**Исправлено 2026-12-23 с согласия разработчика (было P1):** выбор с клавиатуры не вызывал `click` и не переходил по ссылке `to`, потому что `on` вызывал `selected().set()` напрямую. Теперь `Enter` / `Space` нажимают по элементу пункта под фокусом:
```diff
-          if (this.isAvailable(item)) {
-            this.selected().set(item.index)
-          }
+          this.focus().getElement()?.click()
```
Клавиатура идёт тем же путём, что мышь, поэтому отдельная проверка `disabled` / `readonly` / `loading` (`isAvailable`) не нужна и удалена. Для пункта с `to` выбор, как и при клике мышью, задаётся маршрутом: `update:selected` компонент сам не шлёт.
Проверено в Chrome и Firefox: `click` на `Enter` и `Space`, переход `?segment=invoices`, disabled и loading не выбираются.

### Замечания по токенам D1 (не менялись)
- Виртуальный фокус показан только серой заливкой, контраст с дорожкой около 1.3:1 (WCAG 1.4.11 просит 3:1).
- Бейдж в D1 по умолчанию `inverse` и читается на выбранном сегменте; с `inverse: false` вариант `primary` сливается с индикатором (1.18:1).
