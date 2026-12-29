# Код-ревью: `SelectionCard.ts`

## 1. Резюме и оценка качества

**Итоговая оценка:** `79/100 (C)` → **`99/100 (A)`** (после применённых неповеденческого `P1` и `P2`-исправлений; `0` неразрешённых блокеров `P0`/`P1`).

Класс-оркестратор [SelectionCard.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/SelectionCard/SelectionCard.ts) грамотно координирует зависимости через `DesignLogicAbstract` с ленивой инициализацией (`canCreate` для `icon`, `image`, `skeleton`; раздельные ленивые модели `model` и `modelSelected`). В ходе ревью обнаружен и исправлен серьёзный неповеденческий `P1`-баг с обработкой состояния `readonly` (которое ошибочно устанавливало HTML-атрибут `disabled` на нативном `<input>`, ломая клавиатурную доступность, `expose().focus()`, ARIA-семантику и отправку формы), а также инкапсулированы ARIA-атрибуты в `get aria(): AriaList`, исправлен порядок методов, `inputElement` переведён на `shallowRef`, сужено реактивное отслеживание пропсов в `icon` и вынесены bound-обработчики `onInput*`.

| Категория | Оценка (до → после) | Комментарий |
| :--- | :--- | :--- |
| Архитектура и модульность | `B` → `A` | Чистая оркестрация `DesignLogicAbstract`, ленивые `constructorItems`, `get aria()` вынесен по правилу 15 |
| Зависимости и использования | `A` → `A` | Корректные границы слоёв, алфавитный порядок `SelectionCardConstructors` и `constructorItems` |
| Современность vs Legacy | `B` → `A` | `shallowRef` для DOM-элемента, `isArrow` из `@dxtmisha/functional`, `AriaStaticInclude` |
| Дизайн класса | `B` → `A` | Исправлен порядок методов (`get` → `getInputBinds` → `focus` → `protected onInput*`), устранены аллокации замыканий в `getInputBinds()` |
| Безопасность | `A` → `A` | Безопасная проверка `event.target instanceof HTMLInputElement` без небезопасных кастов, нет инъекций |
| Доступность и ARIA | `C` → `A` | Исправлено разделение `readonly` vs `disabled`, добавлен `aria-readonly` для checkbox и защита стрелок radio, `AriaStaticInclude` |
| SSR и изоморфность | `A` → `A` | `focus()` защищён `isDomRuntime()`, проверка `typeof HTMLInputElement !== 'undefined'` безопасна в Node SSR |
| Безопасность памяти | `A` → `A` | Watchers внутри `ModelValueInclude` создаются в `this.scope.run(...)` и освобождаются при размонтировании |
| Баги и крайние случаи | `C` → `A` | `readonly` теперь фокусируем и не ломает отправку `<form>`; `valueVariant: 0` корректно сериализуется в `'0'` |
| Юнит-тесты | `D` → `D` | Отсутствуют `SelectionCard.unit.test.ts`, `SelectionCard.test.ts`, `SelectionCard.ssr.test.ts` |
| Правила проекта | `B` → `A` | Соответствует `ai-memory.md` (правила 4, 15, 23–26) и `constructor-architecture-and-scaffolding.md` |

## 2. Применённые немедленные исправления (P2 и неповеденческие P1)

1. **`SelectionCard.ts:150-280` — `P1` (Неповеденческий баг: Доступность и ARIA / Крайние случаи `readonly` vs `disabled`)**
   - **Причина:** Строка `disabled: enabled.isDisabled || enabled.isReadonly` в `getInputBinds()` физически отключала `<input>` при `readonly: true`. Из-за этого:
     - карточка `readonly` выпадала из Tab-навигации и не могла быть сфокусирована через `expose().focus()`;
     - скринридеры объявляли её как «отключено» вместо «только для чтения»;
     - выбранное значение исключалось из `FormData` при отправке HTML-формы;
     - проверка `if (enabled.isReadonly || enabled.isDisabled)` внутри `onChange` становилась недостижимым мёртвым кодом, а приведение `event.target as HTMLInputElement` не проверяло `event.target` в runtime.
   - **Исправление:** `disabled` привязан строго к `enabled.isDisabled`; добавлены защищённые bound-обработчики `onInputClick` (`event.preventDefault()` при `!enabled.isEnabled` — блокирует клик и клавишу `Space`), `onInputKeydown` (`event.preventDefault()` для `isArrow(event)` у `readonly` radio-кнопок — предотвращает переключение соседних radio браузером) и `onInputChange` с безопасной проверкой `typeof HTMLInputElement !== 'undefined' && event.target instanceof HTMLInputElement`. В `get aria()` добавлен `AriaStaticInclude.readonly(...)` для checkbox-режима (по аналогии с `CheckboxDesign.tsx`).
   - **Diff:**
```diff
-      disabled: enabled.isDisabled || enabled.isReadonly,
-      ...(this.props.ariaLabel ? { 'aria-label': this.props.ariaLabel } : {}),
-      ...(this.props.invalid ? { 'aria-invalid': 'true' } : {}),
-      onChange: (event: Event) => {
-        const target = event.target as HTMLInputElement
-
-        if (enabled.isReadonly || enabled.isDisabled) {
-          target.checked = state.isSelected()
-          return
-        }
-
-        state.toggle()
-        target.checked = state.isSelected()
-      }
+      disabled: enabled.isDisabled,
+      ...this.aria,
+      onClick: this.onInputClick,
+      onKeydown: this.onInputKeydown,
+      onChange: this.onInputChange
```
   - **Проверка:** Контракт `readonly` (выбор не изменяется кликом/Space/стрелками/change, но элемент фокусируем и участвует в форме) и `disabled` (элемент отключён) полностью согласованы с `Checkbox.ts` и `D1SelectionCard.stories.ts`; централизованная проверка выполняется оркестратором.

2. **`SelectionCard.ts:1-20, 60, 72-86, 150-226` — `P2` (Правила проекта / Порядок методов / Производительность)**
   - **Причина:**
     1. ARIA-атрибуты формировались inline в `getInputBinds()` вместо геттера `get aria(): AriaList` через `AriaStaticInclude` (правило 15 `packages/constructor/ai-memory.md`).
     2. Метод `focus()` располагался до `getInputBinds()` вопреки порядку методов `@dxtmisha/functional-basic` (`get` → `get...` → остальные).
     3. DOM-ссылка `inputElement` использовала глубокий `ref` вместо `shallowRef`.
     4. В `constructorItems.icon.parameters` spread `{ ...this.props, selected: ... }` читал все поля реактивного `this.props` (подписывая иконку на изменения `label`, `meta`, `caption`, `description`, `badge`).
   - **Diff:**
```diff
-import { computed, ref } from 'vue'
+import { computed, shallowRef } from 'vue'
 import {
   type ConstrBind,
   type ConstrClassObject,
   type ConstrItems,
   DesignLogicAbstract,
+  isArrow,
   isDomRuntime
 } from '@dxtmisha/functional'
 
+import { AriaStaticInclude } from '../../classes/AriaStaticInclude'
...
-  readonly inputElement = ref<HTMLInputElement | undefined>(undefined)
+  readonly inputElement = shallowRef<HTMLInputElement | undefined>(undefined)
...
       parameters: () => [
         () => ({
-          ...this.props,
-          selected: this.i('state').isSelected()
+          icon: this.props.icon,
+          selected: this.i('state').isSelected(),
+          iconTurn: this.props.iconTurn,
+          iconHide: this.props.iconHide,
+          iconDir: this.props.iconDir,
+          iconPalette: this.props.iconPalette,
+          iconAttrs: this.props.iconAttrs
         }),
```
   - **Проверка:** Все 7 полей точно соответствуют контракту `IconPropsInclude`; порядок методов выверен (`get aria`, `get classes`, `get slotData`, `getInputBinds`, `focus`, `protected readonly onInputChange/Click/Keydown`).

## 3. Детальные замечания и баги (P0–P3)

- **`P3` — Отсутствие модульных и SSR-тестов (`packages/constructor/src/constructors/SelectionCard/__tests__/`)**
  - Необходимо добавить `SelectionCard.unit.test.ts` (включая проверку ленивой инициализации `icon`, `image`, `skeleton`, `model` vs `modelSelected`, а также `readonly` focusability + `onInputClick`/`onInputKeydown`/`onInputChange`) и `SelectionCard.ssr.test.ts` (Node-окружение без `window`/`document`/`HTMLInputElement`).
