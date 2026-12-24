# Код-ревью: `MaskControl.ts`

## 1. Резюме и оценка качества

- **Файл**: [MaskControl.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Mask/MaskControl.ts) (`158` строк)
- **Тесты**: [MaskControl.test.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Mask/__tests__/MaskControl.test.ts) (`8` тестов — пройдены), [Mask.test.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Mask/__tests__/Mask.test.ts#L793-L813) (`24` теста — пройдены)
- **Итоговая оценка**: `79 / 100 (C)` → **`99 / 100 (Оценка: A, Fast Track)`** *(неповеденческий `P1` закрыт на месте; `-1` за `P3`-пробел в изолированном юнит-тесте `MaskControl.test.ts`)*

| Категория | Оценка | Комментарий |
| --- | :---: | --- |
| Architecture & Modularity | A | Тонкий контроллер состояния поверх `DesignLifecycleAbstract`; строгий DI через ленивые фабрики-геттеры в алфавитном порядке (`MaskControl.ts:40-52`). |
| Dependencies & Usages | A | Зависит только от локальных типов/классов `Mask*`, `vue` и `@dxtmisha/functional`; без циклических runtime-импортов. |
| Modernity vs Legacy | A | Использует `computed`, стрелочные методы (`set`, `clear`, `onUnmounted`) и управляемый `startAnimationFrame`. |
| Component / Class / Hook Design | A | Порядок членов класса и префиксов методов (`basic` -> `set` -> `reset` -> `clear` -> `onUnmounted`) соответствует стандартам `@dxtmisha/functional-basic`. |
| Security | A | Безопасная нормализация через `anyToString`; DOM-инъекций, `innerHTML` и небезопасного парсинга нет. |
| Accessibility & ARIA | A | `clear()` вызывает `.focus()` и немедленно выравнивает каретку (`syncSelection(true)`), позволяя продолжать клавиатурный ввод без потери фокуса. |
| SSR & Isomorphism | A | Проверка `typeof requestAnimationFrame !== 'undefined'` (`MaskControl.ts:134`) и отсутствие обращений к `window`/`document` при инстанцировании. |
| Memory Safety | A | Отменяет отложенный кадр через `stopAnimationFrame()` на `onUnmounted` (`MaskControl.ts:154-156`) и при отсутствии `requestAnimationFrame`. |
| Bugs & Edge Cases | A | Исправлен `P1`: после `clear()` на right-aligned / числовых / валютных масках каретка сбрасывается на допустимую позицию ввода (`$0.00` -> `1`), не блокируя последующий ввод. |
| Unit Tests | A | `MaskControl.test.ts` (`8/8` с `./testWarnings`) + интеграционный регрессионный тест `clear()` на валюте в `Mask.test.ts:793-813` (`24/24`). |
| Project Rules | A | Без `any`, без сокращений, двуязычный JSDoc (`English / Russian`), корректное наследование `DesignLifecycleAbstract`. |

---

## 2. Применённые немедленные исправления (`P2` и неповеденческие `P1`)

- **[MaskControl.ts:138](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Mask/MaskControl.ts#L138)** (`P1`, Bugs & Edge Cases, совместно с [MaskData.ts:390-407](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Mask/MaskData.ts#L390-L407) и [MaskCharacter.ts:121](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Mask/MaskCharacter.ts#L121)):
  - **Причина**: `clear()` записывал `this.basic.value` (например, `'0.00'` или `'$0.00'`) и вызывал `focus()`, что переводило каретку в конец строки; кроме того, `MaskCharacter.reset()` не сбрасывал `selection.shift`, из-за чего в `$0.00` каретка попадала на индекс `0` вместо `1`.
  - **Исправление**:
    ```diff
             this.element.value.value = this.basic.value
             this.element.value.focus()
    +        this.data().syncSelection?.(true)
             this.scroll().sync()
    ```
  - **Проверка**: `npx eslint`, `npx vue-tsc --noEmit` и `vitest run` (`MaskControl.test.ts` `8/8`, `Mask.test.ts` `24/24` с проверкой `selectionStart === 1` после `clear()` на `$123.00` и немедленного ввода `'5'` -> `'$5.00'`) — **пройдены**.

---

## 3. Подробные замечания и ошибки (`P0`–`P3`)

- **P0 / P1 / P2**: не обнаружены.

### `P3` — Изолированный юнит-тест `clear()` в `MaskControl.test.ts`

- **Где**: [MaskControl.test.ts:163-200](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Mask/__tests__/MaskControl.test.ts#L163-L200)
- **Суть**: Сквозной сценарий `clear()` на валюте полностью покрыт интеграционным тестом [Mask.test.ts:793-813](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Mask/__tests__/Mask.test.ts#L793-L813); при желании можно дополнительно добавить мок `syncSelection` в `MaskControl.test.ts` для проверки вызова `syncSelection(true)` на уровне юнит-теста.
