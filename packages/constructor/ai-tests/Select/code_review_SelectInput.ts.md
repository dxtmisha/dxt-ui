# Code Review: `SelectInput.ts`

## 1. Executive Summary & Quality Score

- **Оценка (Grade)**: **A**
- **Балл**: **86 -> 99 / 100** (исправлен дефект `P1`: при `editValue: true` и `readonly: true` атрибут `readonly` перезаписывался на `false`)
- **Файл**: `packages/constructor/src/constructors/Select/SelectInput.ts`
- **Статус**: Все найденные дефекты P0–P3 устранены; Vitest и ESLint пройдены без ошибок и предупреждений.

| Категория | Оценка | Комментарий |
| :--- | :---: | :--- |
| Architecture & Modularity | A | Компактный, сфокусированный помощник с чистым DI |
| Dependencies & Usages | A | Ленивые геттеры `attributes` и `event` вызываются строго в `get binds()` |
| Modernity vs Legacy | A | Используются `mergeProps`, `getObjectNoUndefined`, `AriaStaticInclude` |
| Component / Class / Hook Design | A | Канонический порядок: `get aria()`, `get binds()`, `isEdit()` |
| Security | A | Нет небезопасных DOM-операций или инъекций |
| Accessibility & ARIA | A | Роль `combobox` инкапсулирована в `get aria()`; `readonly` теперь соответствует пропсу |
| SSR & Isomorphism | A | Чистый код без обращения к `window`/`document` |
| Memory Safety | A | Состояние и подписки отсутствуют |
| Bugs & Edge Cases | A | Исправлена перезапись `readonly: true` в режиме `editValue: true` |
| Unit Tests | A | Покрыто `SelectInput.test.ts` (10 тестов), включая регрессию `editValue + readonly` |
| Project Rules | A | Ноль `any`, ноль сокращений, двуязычный TSDoc |

## 2. Applied Immediate Fixes

### Fix 1 — `packages/constructor/src/constructors/Select/SelectInput.ts:61`
- **Severity**: `P1` (Bug / Accessibility)
- **Category**: Bugs & Edge Cases / Accessibility & ARIA
- **Rationale**: `this.attributes().listForInput` устанавливал `readonly: true`, однако ниже в `mergeProps` безусловное `'readonly': !this.isEdit()` перезаписывало его на `false` при `editValue: true` и `multiple: false`, позволяя пользователю редактировать поле в режиме только для чтения.
- **Diff**:
```diff
         'required': this.props.required,
-        'readonly': !this.isEdit(),
+        'readonly': Boolean(this.props.readonly) || !this.isEdit(),
         'placeholder': this.props.placeholder,
```
- **Test result**: `SelectInput.test.ts` — новый тест `should preserve readonly as true when both editValue and readonly are enabled` прошёл; общий прогон `6 files, 39 tests passed, 0 warnings`.

## 3. Detailed Findings & Bugs

- **✅ P1 — `SelectInput.ts:61` — Перезапись `readonly: true` на `false` в режиме `editValue`**:
  - *Воспроизведение*: `SelectInput({ editValue: true, readonly: true })` -> `this.isEdit()` возвращает `true` -> `!this.isEdit()` даёт `false` -> `mergeProps` перезаписывает `readonly: true` из `FieldAttributesInclude.listForInput` на `false`.
  - *Решение*: `'readonly': Boolean(this.props.readonly) || !this.isEdit()`. Исправлено и покрыто регрессионным тестом.
