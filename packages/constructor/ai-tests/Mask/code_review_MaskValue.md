# Код-ревью: `MaskValue.ts`

## 1. Резюме и оценка качества

- **Файл**: [MaskValue.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Mask/MaskValue.ts) (`324` строки)
- **Тесты**: [MaskValue.test.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Mask/__tests__/MaskValue.test.ts) (`16` тестов — пройдены), [Mask.test.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Mask/__tests__/Mask.test.ts#L766-L791) (`24` теста — пройдены)
- **Итоговая оценка**: `74 / 100 (C)` → **`99 / 100 (Оценка: A, Fast Track)`** *(оба неповеденческих `P1`-дефекта устранены на месте с регрессионными тестами; `-1` за минорный `P3`)*

| Категория | Оценка | Комментарий |
| --- | :---: | --- |
| Architecture & Modularity | A | Отслеживание предыдущей заполненной даты (`lastDateInfo` / `lastDateMaskKey`) выполняется детерминированно внутри `info` и поддерживается в `onMounted`. |
| Dependencies & Usages | A | Чистая интеграция со всеми потребителями (`Mask.updateByLocale`, `MaskDesign`, `MaskEmit`), без зависимости от порядка регистрации внешних наблюдателей. |
| Modernity vs Legacy | A | Vue 3 `computed` / `watch(..., { immediate: true })`, `DesignLifecycleAbstract`, `Object.hasOwn`, `Object.create(null)`. |
| Component / Class / Hook Design | A | Порядок членов: поля -> конструктор -> `computed` (`public` -> `protected`) -> публичные методы -> защищённые методы. |
| Security | A | `Object.create(null)` и `Object.hasOwn` в `add()` и `getInfoItem()` защищают от prototype pollution. |
| Accessibility & ARIA | N/A | Головной класс преобразования значения без DOM/ARIA. |
| SSR & Isomorphism | A | Нет обращений к `window`/`document`; `onMounted` не запускается на сервере. |
| Memory Safety | A | `stopAll()` / `stopWatch()` в `DesignLifecycleAbstract` останавливает `watch`, `onUnmounted` сбрасывает `infoCache`, `lastDateInfo`, `lastDateMaskKey`. |
| Bugs & Edge Cases | A | Устранены оба `P1`: `valueFinal` больше не пропускает `'~'` (`MASK_CHAR_DELETE`), а смена локали на лениво созданном `<Mask type="date">` без `name`/`value` сохраняет введённую дату. |
| Unit Tests | A | `16/16` тестов в `MaskValue.test.ts` (с `./testWarnings` и тестом `MASK_CHAR_DELETE` в `valueFinal`) + интеграционный тест `Mask.test.ts:766-791`. |
| Project Rules | A | Двуязычный JSDoc (`English / Russian`), строгие типы возврата, ноль `any` и сокращений. |

---

## 2. Применённые немедленные исправления (`P2` и неповеденческие `P1`)

- **[MaskValue.ts:139-151](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Mask/MaskValue.ts#L139-L151)** (`P1`, Bugs & Edge Cases): в `valueFinal` маркер `MASK_CHAR_DELETE` (`'~'`) больше не конкатенируется в итоговое строковое значение; для удалённого слота подставляется `defaultValue ?? ''`:
  ```diff
  -      if (index < basicLength) {
  -        data += basic[index]
  -      } else if (mask[index]) {
  +      const char = index < basicLength ? basic[index] : undefined
  +
  +      if (char !== undefined && char !== MASK_CHAR_DELETE) {
  +        data += char
  +      } else if (mask[index]) {
  ```
- **[MaskValue.ts:74-96, 179-197, 207-237](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Mask/MaskValue.ts#L74-L96)** (`P1`, Architecture & Bugs): обновление `infoCache` перенесено в `computed` `info` через `lastDateInfo` и `lastDateMaskKey`, а `onMounted` регистрирует `watch(this.info, () => undefined, { immediate: true })` (принудительно прогревая и поддерживая отслеживание даже при ленивом создании `MaskValue` после монтирования компонента); `getValueCache()` всегда читает `this.info.value` до проверки `this.infoCache`.
- **[MaskValue.test.ts:1](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Mask/__tests__/MaskValue.test.ts#L1)** (`P2` / `P3`): добавлены `import './testWarnings'`, проверка `item.value` без утечки `'~'` в `MaskValue.test.ts` (`16/16`) и интеграционный тест сохранения даты при смене `language` без `name`/`value` в `Mask.test.ts:766-791`.
- **Проверка**: `npx eslint`, `npx vue-tsc --noEmit`, `MaskValue.test.ts` (`16/16`), `Mask.test.ts` (`24/24`) — **пройдены**.

---

## 3. Подробные замечания и ошибки (`P0`–`P3`)

- **P0 / P1 / P2**: не обнаружены.

### `P3` — Повторное обращение к `this.isStandard(index)` в цикле `info`

- **Файл и строки**: [MaskValue.ts:66](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Mask/MaskValue.ts#L66), [MaskValue.ts:265-267](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Mask/MaskValue.ts#L265-L267)
- **Суть**: Внутри `info` локальный массив `standard = this.valueBasic().chars.value` уже получен, но `this.isStandard(index)` на каждой итерации повторно читает `this.valueBasic().getChar(index)`. На корректность не влияет.
