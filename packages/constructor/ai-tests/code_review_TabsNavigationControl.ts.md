# Code review: TabsNavigationControl.ts

## 1. Executive Summary & Quality Score
**A, 100/100 после исправлений.** Клавиатура и фокус списка вкладок.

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
Все в `src/constructors/TabsNavigation/TabsNavigationControl.ts`, метод `on`. Тесты: `TabsNavigationControl.test.ts` (+3), `SegmentControl.test.ts`, `packages/constructor` 7280/7280.

### P2, Bugs: модификаторы перехватывались
`Alt+ArrowLeft` / `Cmd+ArrowLeft` при фокусе в списке гасились (`preventDefault`), «Назад» в браузере не работало.
```diff
       event.isComposing
+      || event.altKey
+      || event.ctrlKey
+      || event.metaKey
       || !this.data().getLength()
```

### P2, Accessibility: `Enter` на вкладке с реальным фокусом не работал
Без виртуального фокуса клавиша гасилась, и родной клик кнопки (скринридер в режиме фокуса) не происходил.
```diff
-        event.preventDefault()
-        if (item && !item.disabled) {
-          this.selected().set(item.index)
+        if (item) {
+          event.preventDefault()
+          this.focus().getElement()?.click()
         }
```

### P1: с клавиатуры выбирался пункт `loading` / `readonly`
Мышью такой пункт не выбирается. Закрыто тем же изменением, что и пункт ниже (`click` по элементу).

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

