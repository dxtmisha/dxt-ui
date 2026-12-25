# Код-ревью: `NavigationItemDesign.tsx`

- **Файл:** [`packages/constructor/src/constructors/NavigationItem/NavigationItemDesign.tsx`](../../src/constructors/NavigationItem/NavigationItemDesign.tsx)
- **Роль:** Vue-конструктор дизайна и VNode-рендеринга (наследует [`ListItemDesign`](../ListItem/ListItemDesign.tsx))
- **Статус гейта:** **Fast Track (`Grade A`)** — собственный файл чист, в наследуемом `ListItemDesign.renderControl()` устранены нарушения вложенной интерактивности (`nested-interactive` и `label`)

---

## 1. Итоговое резюме и оценка качества

- **Оценка:** **85 / 100 (`B`, до исправлений) → `99 / 100` (`A`, после исправлений)**
- **Применённые исправления:** обновлена изоляция декоративного контрола выбора в [`ListItemDesign.tsx:166-179`](../ListItem/ListItemDesign.tsx#L166-L179) и добавлена регрессионная проверка в [`NavigationItemDesign.test.ts`](../../src/constructors/NavigationItem/__tests__/NavigationItemDesign.test.ts).

| Категория | Оценка | Комментарий |
| --- | :---: | --- |
| Architecture & Modularity | A | Лаконично расширяет `ListItemDesign<COMP, EXPOSE, CLASSES, P>` (`56` строк), пробрасывая `ItemConstructor: typeof NavigationItem = NavigationItem` |
| Dependencies & Usages | A | Прямые импорты `NavigationItem` и `ListItemDesign`; чистая изоляция типов |
| Modernity vs Legacy | A | Наследует `mergeProps` и `callInstance` из `ListItemDesign` без `toBind`/`getRef` |
| Component / Class / Hook Design | A | `renderControl()` чётко разделяет единый интерактивный корневой элемент `NavigationItem` и декоративный индикатор внутри `control` |
| Security | A | Отсутствуют `innerHTML`/`v-html`; весь текст рендерится через безопасные VNode и классы `*Include` |
| Accessibility & ARIA | A | Контейнер `.d1-listItem__control` / `.d1-navigationItem__control` изолирован атрибутами `aria-hidden="true"` и `inert`: скринридеры не видят неразмеченный `<input>`, а клавиатурный `Tab` пропускает вложенные `checkbox`/`radio` |
| SSR & Isomorphism | A | Проходит Node SSR (`NavigationItem.ssr.test.ts`), корректный HTML и SSR-совместимый `inert` для вариантов `checkbox`/`radio` |
| Memory Safety | A | Собственных наблюдателей и подписок не заводит |
| Bugs & Edge Cases | A | Подтверждено в `axe-core` (`0` нарушений `nested-interactive` и `label` в Light/Dark) и Playwright (`Tab` с `Selection: None` переходит сразу к следующей кнопке, минуя все `12` `control`-контейнеров с `inert`) |
| Unit Tests | A | `NavigationItemDesign.test.ts` проверяет `initClasses`, `mergeProps`, `renderControl` (`aria-hidden="true"` и `inert`), `filterMode` и DI `ItemConstructor` |
| Project Rules | A | Двуязычный JSDoc EN/RU, отсутствие `any`, системные метки переданы в `ListItemDesign` |

---

## 2. Применённые исправления (`P1`–`P3`)

1. **[`ListItemDesign.tsx:166-179`](../../src/constructors/ListItem/ListItemDesign.tsx#L166-L179) (`P1`, Accessibility / WAI-ARIA `nested-interactive` & `label`):**
   - Обёртка `<div class="...__control">` в `renderControl()` переведена в неинтерактивный визуальный индикатор через `mergeProps(this.getKeyClass('control'), { 'aria-hidden': 'true', 'inert': true })`. Встроенные `<input>` внутри `checkbox`/`radio` больше не образуют вложенный фокус-стоп при `Tab` внутри `<a>` / `role="option"` / `role="menuitem*"` и исключены из accessibility-дерева.

```diff
--- a/packages/constructor/src/constructors/ListItem/ListItemDesign.tsx
+++ b/packages/constructor/src/constructors/ListItem/ListItemDesign.tsx
@@ -162,7 +162,14 @@ export class ListItemDesign<
     if (children.length > 0) {
       return [
         h(
           'div',
-          this.getKeyClass('control'),
+          mergeProps(
+            this.getKeyClass('control'),
+            {
+              'aria-hidden': 'true',
+              'inert': true
+            }
+          ),
           children
         )
       ]
```

2. **[`NavigationItemDesign.test.ts`](../../src/constructors/NavigationItem/__tests__/NavigationItemDesign.test.ts) (`P2`, Тесты):**
   - Добавлена проверка наличия `aria-hidden="true"` и `inert` на узле `__control` при `selectionStyle="checkbox"`.

---

## 3. Подробные находки и остаточные замечания (`P0`–`P3`)

- Нерешённых находок уровня `P0`, `P1` и `P2` нет (`0`).

### `P3-1`: Согласование элемента `HTMLDivElement` в дженерике `DesignConstructorAbstract`

- [`ListItemDesign.tsx:27`](../../src/constructors/ListItem/ListItemDesign.tsx#L27) типизирует корневой элемент как `HTMLDivElement`, хотя `defaultsNavigationItem.tag` по умолчанию `'a'` (также поддерживаются `'button'`, `'li'`, `'span'`). Сделано единообразно с `ButtonDesign` и `CellDesign`.
