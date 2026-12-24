# Код-ревью: `MaskInclude.ts`

## 1. Резюме и оценка качества

- **Файл**: [MaskInclude.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Mask/MaskInclude.ts) (`170` строк)
- **Тесты**: [MaskInclude.test.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Mask/__tests__/MaskInclude.test.ts) (`16` тестов — пройдены)
- **Итоговая оценка**: **98 / 100 (Оценка: A)** — интеграционный адаптер работает корректно в `Input`, `InputPhone` и `InputSocial` (`-2` балла за отсутствие `./testWarnings` в тестах).

| Категория | Оценка | Комментарий |
| --- | :---: | --- |
| Architecture & Modularity | A | Инкапсулирует подключение `Mask` внутри полей ввода через `ComponentIncludeAbstract`, отделяя определение активности (`active`) от сборки привязок (`toBinds`). |
| Dependencies & Usages | A | Используется в `Input`, `InputPhone` и `InputSocial`; внешние типы `FieldTypeInclude` и `FieldValueInclude` подключены как `import type`. |
| Modernity vs Legacy | A | Использует `computed`, `mergeProps`, `/* #__PURE__ */ new Set(...)` и реактивное наблюдение `watch(this.active, ...)` в `onMounted`. |
| Component / Class / Hook Design | A | Порядок членов (`hasInitElement`, `name`, `propsAttrsName` -> `constructor` -> `active` -> `is` -> `onMounted` -> protected `getExtra`, `toBinds`) и контракты конструктора сохранены. |
| Security | A | Передача параметров обёрнута в `getObjectNoUndefined` (защита от `__proto__`/`constructor`/`prototype` и затирания `undefined`). |
| Accessibility & ARIA | N/A | Делегирует рендеринг целевому компоненту `mask`; атрибуты доступности передаются через `InputDesignAbstract` и `Mask`. |
| SSR & Isomorphism | A | Реактивные `computed` безопасны в SSR; `onMounted` выполняется только на клиенте. |
| Memory Safety | A | Наблюдатель в `onMounted` регистрируется через `this.registerWatch(...)` с очисткой `this.stopWatch()` (`MaskInclude.ts:105-121`), что автоматически очищается при размонтировании в `DesignLogicAbstract`. |
| Bugs & Edge Cases | A | Граничные значения (`0`, `''`, `modelValue`, объектная конфигурация `mask`, не перезаписывающая `type: 'currency'` типом `'text'` по умолчанию) обрабатываются корректно. |
| Unit Tests | B | `16/16` тестов покрывают все ветви активации и приоритеты пропсов, но в [MaskInclude.test.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Mask/__tests__/MaskInclude.test.ts) отсутствует `import './testWarnings'`. |
| Project Rules | A | `/* #__PURE__ */` на `MASK_AUTO_TYPES`, без `any`, без сокращений, полный двуязычный JSDoc. |

---

## 2. Применённые немедленные исправления (P2 и неповеденческие P1)

Автоматические исправления не применялись (режим только чтение исходного кода и тестов по условиям аудита).

---

## 3. Подробные замечания и ошибки (P0–P3)

### Заметка о `getExtra()` (`MaskInclude.ts:129-136`) — сохранено намеренно по решению разработчика

- **Где**: [MaskInclude.ts#L129-L136](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Mask/MaskInclude.ts#L129-L136)
- **Фактическое поведение**: Метод `protected override getExtra(): PropsExtra` возвращает `getBind(this.getProps().mask, super.getExtra(), 'mask', true) as PropsExtra`. Функция `getBind` внутри использует `toBind` (поверхностное слияние и объединение `class`/`style` в массив вместо `mergeProps`), возвращаемый тип сужен до `PropsExtra` вместо `Partial<ConstrBind<PropsExtra>> | undefined`, а при передаче объектного `props.mask` все его ключи разворачиваются в `extra` (при наличии `props.name` метод `toBinds()` в [MaskInclude.ts#L159](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Mask/MaskInclude.ts#L159) перекрывает `name`, а `Mask.binds` в [Mask.ts#L376](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Mask/Mask.ts#L376) исключает `name` из `inputAttrs` видимого `<input>`).
- **Статус**: Нейтральное примечание (не является блокером `P1`) — текущая реализация `getExtra()` оставлена без изменений намеренно по явному решению разработчика (`«кроме п6»`).

### `P3` — Отсутствует импорт `./testWarnings` в модульном тесте (`MaskInclude.test.ts:1`)

- **Где**: [MaskInclude.test.ts#L1-L10](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Mask/__tests__/MaskInclude.test.ts#L1-L10)
- **Суть проблемы**: В [MaskInclude.test.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Mask/__tests__/MaskInclude.test.ts) не подключён `import './testWarnings'` для контроля предупреждений Vue и консоли во время тестовых прогонов.

- **P0 / P1 / P2 замечания**: отсутствуют.
