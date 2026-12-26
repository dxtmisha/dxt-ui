# Code Review: `InputFileDropzone.ts`

- **Файл:** [InputFileDropzone.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/InputFileDropzone/InputFileDropzone.ts)

## 1. Executive Summary & Quality Score

- **Итоговая оценка:** **A (66 → 98 / 100)**
- **Сводка:** Исправлены критичные дефекты доступности (`role="group"`, сломанный `aria-labelledby` через `FieldLabelInclude.id` вместо `labelId`, отсутствие связи `<label for>` ↔ `<input id>`, отсутствие `aria-describedby`/`aria-invalid` на `<input type="file">`) и расхождение `canCreate` для `label`/`message` со статическими предикатами `FieldLabelInclude.is` и `FieldMessageInclude.is`. Передача вложенного `inputAttrs` при наличии пользовательского `dropzoneAttrs.inputAttrs` зафиксирована как ограничение общего слоя (`DropzoneInclude` / `ComponentIncludeAbstract`) и вынесена в `shared_fixes_needed`.

| Категория | Оценка | Комментарий |
|---|---|---|
| Architecture & Modularity | A (98) | `DesignLogicAbstract`, ленивые `constructorItems`, `canCreate` + `callInstance`, алфавитный порядок ключей и `InputFileDropzoneConstructors` в самом оркестраторе. |
| Dependencies & Usages | A (95) | Используются канонические `FieldLabelInclude.is` и `FieldMessageInclude.is`; отмечено ограничение неглубокого `mergeProps` для `dropzoneAttrs.inputAttrs` в `DropzoneInclude`. |
| Modernity vs Legacy | A (100) | TS 5, `getElementId` через `ServerStorage`/`useId`, `isString`, `isFilled`, отсутствие `any`. |
| Component / Class / Hook Design | A (100) | Чистые геттеры `aria`/`expose`, отсутствие прокси-геттеров и пустых заглушек, выделены `getDropzoneExtra`, `getDropzoneInputAttrs`, `getInputId`. |
| Security | A (100) | Безопасная работа со строками и ID, нет `innerHTML` или небезопасных ссылок. |
| Accessibility & ARIA | A (98) | `role="group"`, валидный `aria-labelledby` (`labelId`), очистка при удалении метки, `for`/`id`, `aria-describedby` и `aria-invalid="true"` на `<input type="file">`. |
| SSR & Isomorphism | A (100) | `getElementId()` инициализируется в свойстве экземпляра через `ServerStorage`; нет обращений к DOM на сервере. |
| Memory Safety | A (100) | Нет подписок, таймеров или глобального состояния запроса. |
| Bugs & Edge Cases | A (100) | Покрыты `label: 0`, `helperMessage: '0'`, пустой `fieldMessageAttrs: {}`, `disabled` без/с `forceShowMessage`, динамическое снятие `label`, кастомный `dropzoneAttrs.inputAttrs`. |
| Unit Tests | A (100) | `InputFileDropzone.unit.test.ts` — 7 тестов, 0 предупреждений. |
| Project Rules | A (100) | Порядок членов класса, двуязычный TSDoc, без сокращений и без `any`. |

## 2. Applied Immediate Fixes

1. **`InputFileDropzone.ts:1-12` — `P2` — Project Rules / Reuse:** импортированы `ConstrBind`, `getElementId`, `isString`. Тест: `InputFileDropzone.unit.test.ts` (7/7 ✅).
2. **`InputFileDropzone.ts:62-119` — `P1` — Bugs & Accessibility:**
   - `label.canCreate` заменён на `FieldLabelInclude.is(this.props, undefined, this.slots)` с пробросом `for: this.getInputId()`.
   - `message.canCreate` заменён на `FieldMessageInclude.is(this.props)` (исключено ложное инстанцирование при пустом `fieldMessageAttrs: {}` и исправлена обработка `'0'` и `fieldMessageAttrs.*`).
   - `dropzone` `extra` вынесен в `getDropzoneExtra()` с `getDropzoneInputAttrs()` для проброса `id`, `aria-describedby` и `aria-invalid="true"` на внутренний `<input type="file">`.
3. **`InputFileDropzone.ts:154-243` — `P1` — Accessibility & ARIA:** добавлен `role="group"`, исправлен `aria-labelledby` (`item.labelId` вместо `item.id`, возвращавшего `counterId`/`''`), добавлена защита `hasLabel` от висячего ID после удаления метки.

```diff
-      canCreate: () => FieldLabelInclude.is(this.props) || Boolean(this.slots?.label),
+      canCreate: () => FieldLabelInclude.is(this.props, undefined, this.slots),
       parameters: () => [
         this.props,
         this.naming,
         this.components,
         () => ({
-          isSkeleton: this.props.isSkeleton
+          isSkeleton: this.props.isSkeleton,
+          for: this.getInputId()
         })
       ]
     },
     message: {
       item: FieldMessageInclude,
-      canCreate: () => (
-        isFilled(this.props.helperMessage)
-        || isFilled(this.props.warningMessage)
-        || isFilled(this.props.validationMessage)
-        || Boolean(this.props.fieldMessageAttrs)
-      ),
+      canCreate: () => FieldMessageInclude.is(this.props),
...
   get aria(): AriaList {
+    const hasLabel = FieldLabelInclude.is(this.props, undefined, this.slots)
+
     return {
-      ...AriaStaticInclude.labelledby(this.callInstance('label', item => item.id)),
-      ...AriaStaticInclude.describedby(this.callInstance('message', item => item.id))
+      ...AriaStaticInclude.role('group'),
+      ...AriaStaticInclude.labelledby(
+        hasLabel
+          ? this.callInstance('label', item => item.labelId)
+          : undefined
+      ),
+      ...AriaStaticInclude.describedby(
+        this.callInstance('message', item => item.id)
+      )
     }
   }
```

- **Результат верификации:** Vitest `7 files, 29 tests passed`, ESLint `0 errors, 0 warnings`.

## 3. Detailed Findings & Bugs

- **✅ `P1` — `InputFileDropzone.ts:164` (`aria-labelledby` всегда пуст):** `FieldLabelInclude.id` возвращает `counterId` (`''` при выключенном счётчике). Исправлено на `item.labelId` с проверкой `FieldLabelInclude.is(this.props, undefined, this.slots)`.
- **✅ `P1` — `InputFileDropzone.ts:163` (запрещённые ARIA-атрибуты на `<div>`):** добавлен `role="group"` через `AriaStaticInclude.role('group')` по аналогии с `InputImage`, `SliderField`, `InputCode`.
- **✅ `P1` — `InputFileDropzone.ts:106` (расхождение `message.canCreate`):** замена на `FieldMessageInclude.is(this.props)` устранила создание `FieldMessageInclude` при пустом `fieldMessageAttrs: {}` и согласовала обработку `'0'` и сообщений внутри `fieldMessageAttrs`.
- **✅ `P1` — `InputFileDropzone.ts:62-99` (отсутствие связи `<label for>` ↔ `<input id>` и `aria-describedby`/`aria-invalid` на `<input>`):** добавлены `inputId`, `getInputId()` и `getDropzoneInputAttrs()`; при `disabled && !forceShowMessage` атрибуты сообщения и `aria-invalid` не выводятся.
- **⚠️ Deferred to `shared_fixes_needed` (`P2`) — `DropzoneInclude.ts` / `ComponentIncludeAbstract.ts`:** `ComponentIncludeAbstract.toBinds()` выполняет неглубокий `mergeProps(extra, props.dropzoneAttrs)`, из-за чего передача `props.dropzoneAttrs.inputAttrs` полностью перезаписывает `extra.inputAttrs`. В `InputFileDropzone.ts` учтено безопасно (не создаётся висячий `for`), но для сохранения `aria-describedby`/`aria-invalid` при пользовательском `dropzoneAttrs.inputAttrs` требуется слияние `inputAttrs` в общем `DropzoneInclude.ts`.
