# Code Review: `InputPhoneValidation.ts`

**Файл:** [InputPhoneValidation.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/InputPhone/InputPhoneValidation.ts)

## 1. Executive Summary & Quality Score

- **Оценка:** **88 / 100 (`B`) → 97 / 100 (`A`)** *(регресс 2026-12-23: `P2` автофиксы + проверка `pattern` против `cleanValue` подтверждены)*
- **Автофиксы:** 2 (`P2` расширение типа параметра override `set()` + `isObject` guard; пропуск избыточных `hasKey` для `upperCountry`/`lowerCountry`)

| Категория | Оценка | Комментарий |
| --- | --- | --- |
| Architecture & Modularity | A | Чистое наследование `FieldValidationInclude`, хорошо разделённая логика `phoneMatch`. |
| Dependencies & Usages | A | Использует `hasKey` (`Object.hasOwn`), `isObject`, `isRegExp`, `isFunction`, `isString`. |
| Modernity vs Legacy | A | Корректно сбрасывает флаги `g`/`y` у `RegExp` (строка `302`). |
| Component / Class / Hook Design | A | Порядок методов соблюдён; тип `set()` синхронизирован с базовым классом. |
| Security | A | Безопасен против prototype pollution (`hasKey`); `new RegExp(rule)` защищён `try/catch`. |
| Accessibility & ARIA | A | Возвращает локализованный `textInvalidPhone` через `TextInclude`. |
| SSR & Isomorphism | A | Нет прямых DOM-обращений (делегируется в `FieldValidationInclude`). |
| Memory Safety | A | Нет подписок и таймеров. |
| Bugs & Edge Cases | A | `pattern` проверяет `cleanValue` (`InputPhoneValidation.ts:201`) с сохранением форматированного `value` в объекте ошибки. |
| Unit Tests | A | `InputPhoneValidation.test.ts` (12 тестов) проходит, включая `Object.prototype`-ключи и альтернативные подкоды. |
| Project Rules | A | Двуязычный TSDoc EN/RU, нет `any`. |

## 2. Applied Immediate Fixes (`P2` & Non-Behavioral `P1`)

- **`InputPhoneValidation.ts:7,83-94` | `P2` | Typing Ergonomics & Boundary Hygiene**
  - **Обоснование:** Параметр override `set()` был сужен относительно базового `FieldValidationInclude.set(Event | Record<string, unknown> | FieldValidationItem)`, а оператор `'status' in validation` выполнялся без `isObject(validation)`.
  - **Diff:**
    ```diff
    +  isObject,
    ...
    -  override set(validation: Record<string, unknown> | FieldValidationItem): this {
    +  override set(validation: Event | Record<string, unknown> | FieldValidationItem): this {
         if (
    -      'status' in validation
    +      isObject(validation)
    +      && 'status' in validation
           && validation.status === true
         ) {
    ```
  - **Проверка:** ESLint, `vue-tsc --noEmit`, `InputPhoneValidation.test.ts` (12/12), `InputPhone.test.ts` (27/27) — OK.

- **`InputPhoneValidation.ts:162-177` | `P2` | Light Optimization**
  - **Обоснование:** Исключена повторная проверка `Object.hasOwn` через `hasKey`, когда `upperCountry === country` или `lowerCountry === country` (например, для стандартных uppercase ISO-кодов `'RU'`, `'LV'`, `'US'`).
  - **Diff:**
    ```diff
           const upperCountry = country.toUpperCase()
    -      if (hasKey(phoneMatch, upperCountry)) {
    +      if (
    +        upperCountry !== country
    +        && hasKey(phoneMatch, upperCountry)
    +      ) {
             return phoneMatch[upperCountry]
           }

           const lowerCountry = country.toLowerCase()
    -      if (hasKey(phoneMatch, lowerCountry)) {
    +      if (
    +        lowerCountry !== country
    +        && hasKey(phoneMatch, lowerCountry)
    +      ) {
             return phoneMatch[lowerCountry]
           }
    ```
  - **Проверка:** ESLint, `vue-tsc --noEmit`, `InputPhoneValidation.test.ts` (12/12) — OK.

## 3. Detailed Findings & Bugs (`P0`–`P3`)

- **`[RESOLVED 2026-12-23]` `P2` — Конфликт `pattern` с отформатированным значением маски (`InputPhoneValidation.ts:201-232`):** `super.checkByInput(cleanValue)` проверяет очищенные цифры, возвращая исходный `value` в `FieldValidationItem`. Подтверждено в Chromium: `+7-900-900-12-34` валиден (`aria-invalid: null`), `+7-900-` отклонён (`"Enter 11 digits starting with 7"`).
- **`P3` — Порядок параметров конструктора (`InputPhoneValidation.ts:52-63`):** `countryList`/`data` находятся между `value` и `change` (обусловлено совместимостью с `super(...)`).
- **`P3` — Локаль нативного браузерного `validationMessage`:** в `DemoInputPhonePage.vue` при `required` без `validationCode` после `clear()`/`Reset Form` показывается русское сообщение браузера `"Заполните это поле."` на англоязычном стенде (особенность нативной HTML5-валидации `FieldInputCheckInclude`).
