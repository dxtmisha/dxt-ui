# Код-ревью: `SnackbarItemDesign.tsx`

- **Файл:** [`packages/constructor/src/constructors/SnackbarItem/SnackbarItemDesign.tsx`](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/SnackbarItem/SnackbarItemDesign.tsx)
- **Статус:** ✅ **Пройдено (`Grade A — 100/100`)**

---

## 1. Executive Summary & Quality Score

- **Оценка:** **Grade A — `88/100 → 100/100`** *(все подтверждённые замечания `P2` исправлены)*
- **Применённые авто-правки:** `4` (`P2`: проверка `isFunction(this.slots.body)`, `isFilled(this.props.html)`, переиспользование `isString`, сортировка методов `public -> protected` по алфавиту)
- **Нерешённые блокеры в файле:** `0 P0`, `0 P1`

| Категория | Оценка | Комментарий |
| --- | :---: | --- |
| Architecture & Modularity | Pass | Чистый адаптер `DesignConstructorAbstract`, инлайн-рендер опциональных инклюдов через `this.item.callInstance(..., [])` |
| Dependencies & Usages | Pass | Использует `SnackbarItem` и утилиты `@dxtmisha/functional` (`isFilled`, `isFunction`, `isString`) |
| Modernity vs Legacy | Pass | `mergeProps`, `toRaw`, отсутствие устаревших `toBind`/`toBinds`/`getRef` |
| Component / Class / Hook Design | Pass | Публичные методы `renderBody`, `renderContext`, `renderMain` вынесены перед `protected initClasses`, `initExpose`, `initRender`, `initStyles`; `ref: this.element` привязан |
| Security | Pass | `innerHTML: this.props.html` документирован как доверенный HTML в `props.ts`; слоты, метка, описание и строковый компонент экранируются Vue |
| Accessibility & ARIA | Pass | `this.item.aria` сливается с корневыми атрибутами через `mergeProps` |
| SSR & Isomorphism | Pass | Полностью безопасен для Node SSR (подтверждено `SnackbarItem.ssr.test.ts` — 5/5 тестов) |
| Memory Safety | Pass | Собственных подписок/таймеров/DOM-слушателей нет |
| Bugs & Edge Cases | Pass | Устранён рендер пустых обёрток `.d1-snackbarItem__body` при `slots: { body: undefined }` и `html: '   '` |
| Unit Tests | Pass | `SnackbarItemDesign.test.ts` (4/4) и `SnackbarItem.test.ts` (7/7) |
| Project Rules | Pass | Двуязычный TSDoc, системный блок `// :classes [!]` не изменён, `any` отсутствует |

---

## 2. Applied Immediate Fixes

### Fix 1 (`P2` — Bugs & Edge Cases): Защита от пустых обёрток тела для `html: '   '` и `slots: { body: undefined }`
- **Локация:** [`SnackbarItemDesign.tsx:85-112`](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/SnackbarItem/SnackbarItemDesign.tsx#L85-L112)
- **Категория:** Bugs & Edge Cases
- **Обоснование:** `if (this.props.html)` пропускал пробельные строки `'   '`, а `if (this.slots && 'body' in this.slots)` срабатывал даже когда ключ `body` передан со значением `undefined`, что создавало пустой `<div class="d1-snackbarItem__body"></div>` и лишний flex-отступ `gap`. Исправлено на `isFilled(this.props.html)` и `isFunction(this.slots.body)` (единый стиль с `LabelInclude`).
- **Diff:**
```diff
-    if (this.props.html) {
+    if (isFilled(this.props.html)) {
...
     if (
       this.slots
       && 'body' in this.slots
+      && isFunction(this.slots.body)
     ) {
```
- **Результат проверки:** `SnackbarItemDesign.test.ts` (4/4), `SnackbarItem.test.ts` (7/7), `eslint` — **0 ошибок/предупреждений**.

### Fix 2 (`P2` — Project Rules): Переиспользование примитива `isString`
- **Локация:** [`SnackbarItemDesign.tsx:121`](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/SnackbarItem/SnackbarItemDesign.tsx#L121)
- **Категория:** Modernity vs Legacy / Project Rules
- **Обоснование:** Замена `typeof this.props.component === 'string'` на `isString(this.props.component)` из `@dxtmisha/functional` унифицирует код с `SnackbarDesign.tsx` и правилами `@dxtmisha/functional-basic`.
- **Diff:**
```diff
-        typeof this.props.component === 'string'
+        isString(this.props.component)
           ? h(this.props.component, this.props.componentProps)
           : h(toRaw(this.props.component), this.props.componentProps)
```
- **Результат проверки:** `SnackbarItemDesign.test.ts` (4/4), `SnackbarItem.test.ts` (7/7), `eslint` — **0 ошибок/предупреждений**.

### Fix 3 (`P2` — Project Rules): Канонический порядок методов класса (`public -> protected`)
- **Локация:** [`SnackbarItemDesign.tsx:79-240`](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/SnackbarItem/SnackbarItemDesign.tsx#L79-L240)
- **Категория:** Component / Class / Hook Design
- **Обоснование:** Ранее публичные методы `renderMain`, `renderContext`, `renderBody` находились ниже `protected` методов `initExpose`, `initClasses`, `initStyles`, `initRender`. Переупорядочено строго по правилу `@dxtmisha/functional-basic`: сначала `public` (`renderBody`, `renderContext`, `renderMain`), затем `protected` (`initClasses`, `initExpose`, `initRender`, `initStyles`).
- **Diff:**
  Перенесены блоки `renderBody`, `renderContext`, `renderMain` выше `protected`-методов; внутри каждой группы выполнена алфавитная сортировка.
- **Результат проверки:** `SnackbarItemDesign.test.ts` (4/4), `SnackbarItem.test.ts` (7/7), `eslint` — **0 ошибок/предупреждений**.

---

## 3. Detailed Findings & Bugs

- **✅ Fix 1 (`P2`):** Пустые обёртки `.d1-snackbarItem__body` при `html: '   '` и `slots: { body: undefined }` (`SnackbarItemDesign.tsx:85-112`) — исправлено.
- **✅ Fix 2 (`P2`):** Ручная проверка `typeof ... === 'string'` вместо `isString` (`SnackbarItemDesign.tsx:121`) — исправлено.
- **✅ Fix 3 (`P2`):** Нарушение порядка методов класса `public -> protected` (`SnackbarItemDesign.tsx:79-240`) — исправлено.
- **ℹ️ Security Note (без изменения контракта):** Проп `html` рендерится через `innerHTML` без встроенного санитайзера; в `props.ts` явно задокументировано, что вызывающая сторона обязана санитизировать недоверенный HTML.
