# Код-ревью: `CheckboxSelected` (`packages/constructor/src/constructors/Checkbox/CheckboxSelected.ts`)

## 1. Executive Summary & Quality Score

- **Оценка:** **78 / 100 (C) → 100 / 100 (A)** (после устранения багов синхронизации при снятии отметки и сбросе в `undefined`)
- **Гейт:** **Fast Track** (`0` `P0`, `0` `P1`)

| Категория | Оценка | Комментарий |
| --- | --- | --- |
| Architecture & Modularity | A | Наследует `DesignLifecycleAbstract`, выделен в отдельный класс в директории `Checkbox` |
| Dependencies & Usages | A | Чистые `import type` для `FieldValueInclude`, `ModelInclude`, `CheckboxProps` |
| Modernity vs Legacy | A | Наблюдатели `watch` зарегистрированы в `onMounted` через `this.stopWatch()` и `this.registerWatch(...)` |
| Component / Class / Hook Design | A | Симметричная двусторонняя синхронизация `selected`/`modelSelected` <-> `value.item` |
| Security | A | Безопасное приведение через `anyToString` |
| Accessibility & ARIA | N/A | Управляет реактивной синхронизацией значения и модели выбора |
| SSR & Isomorphism | A | Начальное состояние вычисляется синхронно в конструкторе; watchers активируются только после mount |
| Memory Safety | A | Подписки корректно очищаются через `DesignLifecycleAbstract.stopAll()` |
| Bugs & Edge Cases | A | Исправлены снятие активного варианта (`valueVariantHide` с защитой от совпадения со значением `valueVariant`) и сброс `selected -> undefined` |
| Unit Tests | A | `CheckboxSelected.test.ts`: 16/16 тестов пройдено (добавлены 3 регрессионных кейса), + интеграционный групповой тест в `Checkbox.test.ts` |
| Project Rules | A | Двуязычный JSDoc EN/RU (включая `@param resetOnUndefined`), строгий порядок членов класса |

## 2. Applied Immediate Fixes (`P2` & Non-Behavioral `P1`)

1. **`packages/constructor/src/constructors/Checkbox/CheckboxSelected.ts:121-136` (`P1` — снятие отмеченного `valueVariant`):**
   - **Проблема:** `updateByValue()` обрабатывал только установку (`this.value().item.value && this.selected.value !== valueVariant`), игнорируя снятие галочки (`!this.value().item.value && this.selected.value === valueVariant`), из-за чего `v-model:selected` оставался на старом значении во всех браузерах.
   - **Исправление:** добавлена ветка `else if (!this.value().item.value && this.selected.value === valueVariant)`: вычисляется `nextValue` через `anyToString(this.props.valueVariantHide)` (если `valueVariantHide !== undefined`), с откатом к `undefined`, если `nextValue === valueVariant` (например, `valueVariant: 0` при дефолтном `valueVariantHide: '0'`).

2. **`packages/constructor/src/constructors/Checkbox/CheckboxSelected.ts:68-73, 98-115` (`P1` — сброс внешнего `selected` в `undefined`):**
   - **Проблема:** при переходе внешнего пропса `selected` / `modelSelected` от заданного значения к `undefined` `update()` делал ранний `return`, оставляя чекбокс отмеченным.
   - **Исправление:** `update(resetOnUndefined = false)` принимает флаг из `onMounted` (`oldValues?.[0] !== undefined`): в конструкторе `selected === undefined` по-прежнему не сбрасывает `modelValue`, а при сбросе заданного `selected` родителем к `undefined` после монтирования снимает отметку (`this.value().set(false)` и `this.selected.value = undefined`).

3. **Тесты:** добавлены 3 юнит-теста в `CheckboxSelected.test.ts` (`16/16`) и e2e групповой цикл в `Checkbox.test.ts` (`12/12`); проверено в Chromium, Firefox и WebKit (`TC-INT-002`: `alpha` -> `beta` -> uncheck `none` -> `Select Alpha`).

## 3. Detailed Findings & Bugs (`P0`–`P3`)

- **`P3` (примечание по архитектуре, `CheckboxSelected.ts:74-76, 114`):** при обновлении внешнего пропса `selected` от родителя `update()` присваивает `this.selected.value = selected`, что вызывает повторный эмит `update:selected` обратно родителю. Поведение зафиксировано существующими тестами `CheckboxSelected.test.ts` и оставлено без изменений для полной обратной совместимости.
