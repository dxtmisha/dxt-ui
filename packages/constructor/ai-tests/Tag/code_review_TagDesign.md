# Код-ревью: `TagDesign.tsx`

- **Файл**: [TagDesign.tsx](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Tag/TagDesign.tsx)
- **Сущность**: `TagDesign` (Vue VNode рендерер компонента `Tag` на базе `DesignConstructorAbstract`)
- **Зависимости**: `vue` (`h`, `mergeProps`, `VNode`), `@dxtmisha/functional` (`DesignConstructorAbstract`, `isFunction`), `AriaStaticInclude`, `Tag`

## 1. Резюме и оценка качества

- **Оценка**: **A (90/100) -> A (99/100)** (`Fast Track` на уровне файла; открытых `P0`/`P1` в самом файле нет, есть 1 связанное с `Tag.ts` замечание `P3`)
- **Вердикт**: Чистый рендерер без бизнес-логики и прямых мутаций DOM. После сортировки публичных render-методов по алфавиту, перевода слотов `close`/`icon` на `isFunction` + `this.initSlot(...)` и упрощения типа `children` файл соответствует стандартам `DesignConstructorAbstract`.

| Категория | Оценка | Комментарий |
| --- | :---: | --- |
| Architecture & Modularity | A | Разделение `Tag` (логика) и `TagDesign` (сборка VNode) соблюдено; `label` рендерится напрямую через `callInstanceArray`. |
| Dependencies & Usages | A | Используется в `D1Tag.vue`; системные метки `// :classes [!]` не нарушены. |
| Modernity vs Legacy | A | Использует `mergeProps`, `initSlot`, `isFunction`, без устаревших `toBind`/`getRef`. |
| Component / Class / Hook Design | A | Порядок публичных (`renderClose`, `renderIcon`, `renderIndicator`) и защищённых (`initClasses`, `initExpose`, `initRender`, `initStyles`) методов алфавитный. |
| Security | A | Отсутствуют `v-html`/`innerHTML`; пользовательские слоты рендерятся через Vue `renderSlot`. |
| Accessibility & ARIA | A | Декоративная точка помечена `aria-hidden="true"`; кнопка закрытия использует нативный `<button>` (при слоте `close` — обёртка `<span>`, без вложенных `<button>`). |
| SSR & Isomorphism | A | Чистый рендеринг VNode без браузерных глобалов. |
| Memory Safety | A | Собственных подписок, таймеров и слушателей не создаёт. |
| Bugs & Edge Cases | A | Защита `isFunction` перед вызовом слотов; при `slots.close` не инстанцируется `iconClose`, при `slots.icon` не инстанцируется `icon`. |
| Unit Tests | F | Каталог `packages/constructor/src/constructors/Tag/__tests__/` (`TagDesign.test.ts`) ещё не создан. |
| Project Rules | A | Двуязычный TSDoc EN/RU, явные типы возврата, нет `any` и сокращений, системные метки сохранены. |

## 2. Применённые немедленные исправления (P2 и неповеденческие P1)

1. **[TagDesign.tsx:1-6, 74-131, 169](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Tag/TagDesign.tsx#L74-L131) — `P2` (Project Rules / Component Design)**
   - **Причина**:
     - Публичные методы рендеринга нарушали алфавитный порядок (`renderClose` -> `renderIndicator` -> `renderIcon` вместо `renderClose` -> `renderIcon` -> `renderIndicator`), что противоречит правилам упорядочивания методов из `ai-prompt.md`.
     - В `renderClose` и `renderIcon` использовались сырые проверки `if (this.slots?.close)` / `if (this.slots?.icon)` и прямой вызов `[this.slots.close(...)]` / `[this.slots.icon()]`, создавая лишнюю вложенность массивов `[VNode[]]` и обходя стандартный хелпер `DesignConstructorAbstract.initSlot(...)` (`renderSlot` + `isFunction`). Переведено на `isFunction` + `this.initSlot(...)` по образцу `AlertDesign.tsx:76-82`.
     - Переменная `children` в `initRender()` имела тип `VNodeArrayChildren`, хотя все 4 дочерних источника возвращают `VNode[]`; упрощено до `VNode[]`, неиспользуемый импорт `VNodeArrayChildren` удалён.
   - **Проверка**: Запуск `tsc`/`eslint`/`vitest` делегирован централизованному оркестратору по правилам изоляции; сигнатуры `initSlot` и `h` сверены с `DesignConstructorAbstract` и `AlertDesign.tsx`.

```diff
-import { h, mergeProps, type VNode, type VNodeArrayChildren } from 'vue'
+import { h, mergeProps, type VNode } from 'vue'
 import {
   type ConstrOptions,
   type ConstrStyles,
-  DesignConstructorAbstract
+  DesignConstructorAbstract,
+  isFunction
 } from '@dxtmisha/functional'
...
-    if (this.slots?.close) {
+    if (isFunction(this.slots?.close)) {
       return [
         h(
           'span',
           this.getKeyClass('close'),
-          [this.slots.close({ close: this.item.onClose })]
+          this.initSlot('close', undefined, { close: this.item.onClose })
         )
       ]
     }
...
+  readonly renderIcon = (): VNode[] => {
+    if (isFunction(this.slots?.icon)) {
+      return [h('span', this.getKeyClass('icon'), this.initSlot('icon'))]
+    }
+
+    return this.item.callInstanceArray('icon', item => item.renderIcon())
+  }
+
   readonly renderIndicator = (): VNode[] => {
...
-  readonly renderIcon = (): VNode[] => {
-    if (this.slots?.icon) {
-      return [h('span', this.getKeyClass('icon'), [this.slots.icon()])]
-    }
-
-    return this.item.callInstanceArray('icon', item => item.renderIcon())
-  }
...
-    const children: VNodeArrayChildren = [
+    const children: VNode[] = [
```

## 3. Детальные замечания и баги (P0–P3)

### [P3] Порядок аргументов `mergeProps(this.getAttrs(), this.item.binds, ...)` при будущем добавлении дефолтной `role`

- **Место**: [TagDesign.tsx:180-191](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Tag/TagDesign.tsx#L180-L191)
- **Описание**: Сейчас `this.getAttrs()` передаётся в `mergeProps` раньше `this.item.binds`. Пока `Tag.binds` не эмитит `role`, это не конфликтует с пользовательским `role="..."`. Однако при закрытии поведенческого `P1` из [code_review_Tag.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/Tag/code_review_Tag.md) (добавление `role="group"` / `role="img"` по умолчанию при `ariaLabel`) аргумент `this.item.binds` необходимо переставить перед `this.getAttrs()` (как в `BadgeDesign.tsx:131-133`), иначе дефолтная роль в `binds` перезапишет явно переданный вызывающей стороной `role="status"`.
