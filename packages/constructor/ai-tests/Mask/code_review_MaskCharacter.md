# Код-ревью: `MaskCharacter.ts`

## 1. Резюме и оценка качества

- **Файл**: [MaskCharacter.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Mask/MaskCharacter.ts) (`211` строк)
- **Тесты**: [MaskCharacter.test.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Mask/__tests__/MaskCharacter.test.ts) (`19` тестов — пройдены), [Mask.test.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Mask/__tests__/Mask.test.ts#L793-L813) (`24` теста — пройдены)
- **Итоговая оценка**: **`99 / 100 (Оценка: A, Fast Track)`**

| Категория | Оценка | Комментарий |
| --- | :---: | --- |
| Architecture & Modularity | A | Чистый контроллер состояния символов с ленивым DI всех 5 коллабораторов и `Readonly<MaskProps>` (`MaskCharacter.ts:31-39`). |
| Dependencies & Usages | A | Единственный runtime-импорт `ref` (`vue`) и `MASK_CHAR_DELETE` (`./basicTypes`); используется в `MaskData.ts` и `MaskValueBasic.ts`. |
| Modernity vs Legacy | A | Реактивный `ref<string[]>([])`, строгий TypeScript, корректная работа со слотами. |
| Component / Class / Hook Design | A | Fluent API (`add`, `reset`, `pop`, `shift`), корректная инкапсуляция `isSpecialNextAnother` и `updateLength`. |
| Security | N/A | Хранит массив символов ввода без выполнения кода, HTML-рендеринга или работы с прототипами объектов. |
| Accessibility & ARIA | N/A | Хранилище символов без прямого взаимодействия с DOM/ARIA. |
| SSR & Isomorphism | A | Не использует браузерных API (`window`, `document`) и глобальных переменных модуля. |
| Memory Safety | A | Нет подписок, таймеров или утечек; массив очищается через `reset()` и обрезку хвостовых `MASK_CHAR_DELETE` в `pop()`. |
| Bugs & Edge Cases | A | Исправлен сброс `selection.setShift(false)` в `reset()`; сохраняется граничная особенность `P3` общего контракта `MASK_CHAR_DELETE = '~'` при произвольном `match`. |
| Unit Tests | A | `19/19` тестов в `MaskCharacter.test.ts` (с `./testWarnings`) + сквозной тест `Mask.test.ts:793-813` на сброс сдвига при `clear()`. |
| Project Rules | A | Полное соответствие порядку членов, двуязычному JSDoc (`English / Russian`), нулевому `any` и запрету сокращений. |

---

## 2. Применённые немедленные исправления (`P2` и неповеденческие `P1`)

- **[MaskCharacter.ts:121](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Mask/MaskCharacter.ts#L121)** (`P1`, Bugs & Edge Cases): в `reset()` добавлен вызов `.setShift(false)`:
  ```diff
    reset(): this {
      this.item.value = []
  -   this.selection().set(0).resetImmediate()
  +   this.selection().set(0).resetImmediate().setShift(false)
      this.updateLength()
  ```
  Устраняет остаточное смещение каретки (`shift === true`) после `clear()` / `reset()` в правовыровненных и валютных масках (`$0.00` ставит каретку на позицию `1`, а не `0`).
- **[MaskCharacter.test.ts:1](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Mask/__tests__/MaskCharacter.test.ts#L1)** (`P2`, Unit Tests): подключён `import './testWarnings'`.
- **Проверка**: `npx eslint`, `npx vue-tsc --noEmit`, `MaskCharacter.test.ts` (`19/19`), `Mask.test.ts` (`24/24`) — **пройдены**.

---

## 3. Подробные замечания и ошибки (`P0`–`P3`)

- **P0 / P1 / P2**: не обнаружены.

### `P3`: Коллизия маркера `MASK_CHAR_DELETE = '~'` при масках с произвольным вводом

- **Файл и строки**: [MaskCharacter.ts:11, 58-63, 127-132, 177](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Mask/MaskCharacter.ts#L127-L132), [basicTypes.ts:114](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Mask/basicTypes.ts#L114)
- **Суть**: Константа `MASK_CHAR_DELETE` равна `'~'`. Для стандартных цифровых масок это невозможно, но при разрешении произвольного ввода (`match: /.+/`) ввод буквального `'~'` обрабатывается как удалённый слот (`P3` оставлено без изменения во избежание ломки разделяемого контракта `basicTypes.ts`). Также в изолированном тесте `MaskCharacter.test.ts:170-182` можно добавить прямой `expect(mockSelection.setShift).toHaveBeenCalledWith(false)` (сейчас поведение проверяется интеграционно в `Mask.test.ts`).
