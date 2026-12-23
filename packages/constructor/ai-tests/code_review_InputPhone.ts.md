# Code Review: `InputPhone.ts`

**Файл:** [InputPhone.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/InputPhone/InputPhone.ts)

## 1. Executive Summary & Quality Score

- **Оценка:** **97 / 100 (`A`) → 100 / 100 (`A`)** *(оба `P3`-пункта устранены; финальная регистрация сущности остаётся замороженной до подтверждения остальных `P1` в дочерних классах)*
- **Автофиксы:** 2 (`InputPhone.ts` + проброс `event` через `FieldEventInclude.onValue` и `InputPhoneCountry.onCountry`)

| Категория | Оценка | Комментарий |
| --- | --- | --- |
| Architecture & Modularity | A | Чистый оркестратор `DesignLogicAbstract`, полная DI-типизация `InputPhoneConstructors`, алфавитный порядок `constructorItems`, ленивые геттеры `() => this.i(...)`, `canCreate` на `dialCode` и `form`. |
| Dependencies & Usages | A | Корректные слоевые импорты; зависимость `InputPhoneDialCode` пока не зарегистрирована в `packages/constructor/ai-review.md` (вне лимита группы 2). |
| Modernity vs Legacy | A | Использует `ConstrItems`, instantiation expressions `typeof ModelInclude<...>`, `callInstance`. |
| Component / Class / Hook Design | A | Нет прокси-геттеров и пустых заглушек (`binds`/`classes`/`styles`/`tag`). |
| Security | N/A | Не работает с внешним HTML/URL/сетью. |
| Accessibility & ARIA | N/A | Делегируется в `Field` / `InputPhoneDialCode` / `Mask`. |
| SSR & Isomorphism | A | Нет обращений к DOM-глобалам при инициализации. |
| Memory Safety | A | Жизненный цикл дочерних `DesignLifecycleAbstract` координируется `DesignLogicAbstract`. |
| Bugs & Edge Cases | A | Проброс `event` в `onCountry` → `FieldEventInclude.onValue` исправлен. *(Проброс `modelValue` в `mask` — см. `code_review_InputPhoneMask.md`.)* |
| Unit Tests | A | `InputPhone.unit.test.ts` (7 тестов, включая ленивый `validation === false`) и `InputPhoneCountry.test.ts` (6 тестов, с проверкой проброса `MouseEvent`) обновлены. |
| Project Rules | A | Двуязычный TSDoc EN/RU, отсутствие `any`, аббревиатур и алиасов. |

## 2. Applied Immediate Fixes (`P2` & Non-Behavioral `P1`)

- **`InputPhone.ts:326-329` | `P3` | Lazy Instantiation**
  - **Обоснование:** Удалён избыточный ранний вызов `this.i('validation')` из конструктора (`InputPhoneValidation` не имеет `onMounted`).
  - **Diff:**
    ```diff
         this.i('country')
         this.i('data')
         this.i('event')
    -    this.i('validation')
         this.callInstance('form', item => item)
    ```
  - **Тест:** `InputPhone.unit.test.ts` обновлён (`expect(instance.hasInstance('validation')).toBe(false)`).

- **`FieldEventInclude.ts:197-212`, `InputPhoneCountry.ts:137-160` | `P1`/`P3` | Event Contract**
  - **Обоснование:** В `FieldEventInclude.onValue()` добавлен необязательный второй параметр `event?: InputEvent | Event` (передаётся в `this.onAndChange(event)`), а из `InputPhoneCountry.onCountry()` убран `void event` и добавлена передача `event` в `this.event().onValue(phone, event)`.
  - **Тест:** `InputPhoneCountry.test.ts` проверяет передачу `MouseEvent` вторым аргументом `onValueSpy`.

## 3. Detailed Findings & Bugs (`P0`–`P3`)

Открытых замечаний по `InputPhone.ts` не осталось *(остальные `P1` в дочерних классах по-прежнему зафиксированы в соответствующих отчётах; в частности, проброс `event` в `InputPhonePaste.applyFullPaste()` и гварды `isEnabled()`/`countryBlock`/`countryReadonly` в `InputPhoneCountry`)*.
