# Код-ревью: `MapControlMapTypeDesign.tsx`

**Файл:** [MapControlMapTypeDesign.tsx](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/MapControlMapType/MapControlMapTypeDesign.tsx)
**Область:** Класс рендеринга `MapControlMapTypeDesign` (наследник `DesignConstructorAbstract`)

---

## 1. Резюме и оценка качества

**Итоговая оценка:** **82 / 100 (B) -> 98 / 100 (A)** *(после применённого не поведенческого P1 бага-фикса и P2 исправлений)*

`MapControlMapTypeDesign` корректно разделяет рендеринг на выделенные arrow-методы (`renderButtons`, `renderMenu`, `renderTriggerButton`), безопасно использует `mergeProps` для объединения внешних атрибутов, привязок `MenuControlItem` и классов, а также сохраняет `ref: this.element`. В ходе ревью исправлен `P1` баг потери публичного пропа `disableFocusReturn` в режиме `menu`, очищены невалидные HTML-атрибуты `selected` и `icon` в нативном `<button>`-фоллбеке и выровнен алфавитный порядок методов класса.

| Категория | Оценка | Комментарий |
| :--- | :--- | :--- |
| Architecture & Modularity | A | Чистое разделение `DesignConstructorAbstract` и логики `MapControlMapType` |
| Dependencies & Usages | A | Корректная интеграция с `Menu` (`roleList="menu"`, `roleItem="menuitemradio"`) и `Button` |
| Modernity vs Legacy | A | Используется `mergeProps` из Vue, `h()`, без устаревших `toBind`/`getRef` |
| Component / Class / Hook Design | A | Методы отсортированы по алфавиту, маркеры `// :classes [!]` не затронуты |
| Security | A | Нет `innerHTML`/`v-html`, строгие текстовые/слотовые рендеры |
| Accessibility & ARIA | A | Передаются `roleList="menu"`, `roleItem="menuitemradio"`, `controlProps.binds`, `disableFocusReturn` |
| SSR & Isomorphism | A | Корректно рендерится в Node (`renderToString`) в обоих режимах `buttons` и `menu` |
| Memory Safety | A | Нет побочных эффектов в рендере |
| Bugs & Edge Cases | A | Исправлена потеря пропа `disableFocusReturn` и утечка `selected`/`icon` на нативный `<button>` |
| Unit Tests | A | Покрыты оба режима (`buttons` и `menu`), `disableFocusReturn`, нативный фоллбек и SSR |
| Project Rules | A | Без сокращений, двуязычный JSDoc, не тронуты системные метки `// :classes [!]` |

---

## 2. Применённые немедленные исправления (`P2` и не поведенческие `P1`)

### Исправление 1: Проброс публичного пропа `disableFocusReturn` в `renderMenu()` (`P1`, не поведенческий баг-фикс)
- **Местоположение:** `MapControlMapTypeDesign.tsx:120-137`
- **Категория:** Bugs & Edge Cases / Accessibility & ARIA
- **Обоснование:** `MapControlMapTypePropsBasic` наследует `MenuPropsInclude<Menu>`, публично объявляя проп `disableFocusReturn?: boolean`. Однако `renderMenu()` не передавал его в компонент `menu`, из-за чего `<D1MapControlMapType disable-focus-return />` молча игнорировался. Условная передача `...(this.props.disableFocusReturn ? { disableFocusReturn: true } : {})` перед `this.props.menuAttrs ?? {}` восстанавливает контракт без изменения поведения по умолчанию и с сохранением приоритета `menuAttrs`.
- **Diff:**
```diff
           autoClose: true,
           disabled: this.item.isDisabled(),
+          ...(this.props.disableFocusReturn ? { disableFocusReturn: true } : {}),
           onClickLite: this.item.onMenuSelect,
           class: this.classes?.value.menu
```
- **Результат проверки:** Подтверждено новым тестом в `MapControlMapType.test.ts` (4/4 тестов пройдены).

### Исправление 2: Исключение компонентных пропов `selected` и `icon` из нативного `<button>`-фоллбека (`P2`)
- **Местоположение:** `MapControlMapTypeDesign.tsx:96-101`, `MapControlMapTypeDesign.tsx:174-178`
- **Категория:** Component Design / HTML Validity
- **Обоснование:** При отсутствии зарегистрированного компонента `button` (headless/тесты) `h('button', { ...binds })` пробрасывал компонентные свойства `selected` и `icon` прямо в DOM (`<button selected="true">`, `<button icon="layers">`), что является невалидной HTML-разметкой для `<button>`.
- **Diff:**
```diff
       } else {
+        const { selected: _selected, ...nativeBinds } = binds
         children.push(
-          h('button', { key: `mapType-${option.value}`, ...binds }, slot ? [slot] : option.label)
+          h('button', { key: `mapType-${option.value}`, ...nativeBinds }, slot ? [slot] : option.label)
         )
       }
```
```diff
+    const { icon: _icon, ...nativeBinds } = binds
+
     return [
-      h('button', { key: 'mapTypeTrigger', ...binds }, slot ? [slot] : this.item.activeLabel)
+      h('button', { key: 'mapTypeTrigger', ...nativeBinds }, slot ? [slot] : this.item.activeLabel)
     ]
```
- **Результат проверки:** Проверено в `MapControlMapType.test.ts` и `MapControlMapType.ssr.test.ts` (`expect(...).not.toContain(' selected=')`, `not.toContain(' icon=')`).

### Исправление 3: Алфавитный порядок методов класса (`P2`)
- **Местоположение:** `MapControlMapTypeDesign.tsx:73-249`
- **Категория:** Project Rules
- **Обоснование:** Публичные render-методы упорядочены по алфавиту (`renderButtons`, `renderMenu`, `renderTriggerButton`), защищённые методы — по алфавиту (`initClasses`, `initExpose`, `initRender`, `initStyles`), без изменения содержимого блока `// :classes [!]`.
- **Результат проверки:** `vitest` и `eslint` пройдены без ошибок.

---

## 3. Детальные замечания и дефекты (`P0`–`P3`)

Нерешённых дефектов `P0`–`P2` нет.

- **P3 — Вызов `this.components?.render('menu', ...)` вместо `MenuInclude` (`MapControlMapTypeDesign.tsx:120`)**: в отличие от части других конструкторов, `Menu` рендерится напрямую через `this.components?.render('menu', ...)`, что упрощает переключение между `menu` и `buttons` без обязательного `MenuExposeInclude`, но требует ручной синхронизации пропов `MenuPropsInclude`. При добавлении новых пропов в `MenuPropsInclude` следует проверять их проброс в `renderMenu()`.
