# Code Review: `Group.ts`

- **Файл:** [Group.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Group/Group.ts)
- **Статус гейта:** **PASSED / FINALIZED** — `0` открытых дефектов в изолированном файле (`4` унаследованных замечания вынесены в `shared_fixes_needed`).

## 1. Executive Summary & Quality Score

- **Итоговая оценка файла:** **A (100 / 100)** — файл изначально чистый, правки в `Group.ts` не потребовались.

| Категория | Оценка | Комментарий |
|---|---|---|
| Architecture & Modularity | A (100) | Чистое наследование от `Block` без дублирования логики и без избыточных прокси-геттеров. |
| Dependencies & Usages | A (100) | Единственный рантайм-импорт `Block` из `../Block`. |
| Modernity vs Legacy | A (100) | Современный TypeScript / `DesignLogicAbstract` через `Block`. |
| Component / Class / Hook Design | A (100) | Минималистичный специализированный класс согласно `ai-memory.md` #9 (наследование компонентов). |
| Security | A (100) | Небезопасные операции отсутствуют. |
| Accessibility & ARIA | A (100) | Делегирует `aria-labelledby` / `aria-describedby` в `Block.aria`; замечание по `aria-labelledby` на `<div>` без `role` и граничным случаям `labelId`/`label`/`description` вынесено в `shared_fixes_needed`. |
| SSR & Isomorphism | A (100) | Без прямых обращений к DOM; `Group.ssr.test.ts` (`4/4`) проходит чисто. |
| Memory Safety | A (100) | Управление жизненным циклом и `effectScope` полностью делегировано `Block` / `DesignLogicAbstract`. |
| Bugs & Edge Cases | A (100) | Собственных багов в `Group.ts` нет; унаследованные граничные дефекты `Block.ts`/`HeaderInclude.ts`/`DescriptionInclude.ts`/`setAreaValue.ts` задокументированы в разделе 3. |
| Unit Tests | A (100) | `Group.unit.test.ts` (`10/10`) с `testWarnings.ts`, `effectScope()`, ленивой инициализацией, DI-переопределениями (`area`, `header`, `description`) и граничными значениями (`0`, `''`, `'   '`, `undefined`). |
| Project Rules | A (100) | Ноль `any`, ноль сокращений, двуязычный TSDoc `English / Russian`. |

## 2. Applied Immediate Fixes

Автоматические правки не потребовались (код `Group.ts` изначально чистый).

## 3. Detailed Findings & Bugs

Собственных открытых замечаний `P0`–`P3` в `Group.ts` нет.

Унаследованные замечания в общих файлах (вне периметра изоляции `Group`, переданы в `shared_fixes_needed`):

1. **`P1` (deferred → `shared_fixes_needed`) — `Block.ts:L205-L208` + `HeaderInclude.ts:L161`:** расхождение `||` vs `??` для пустой строки `labelId: ''`.
   - *Воспроизведение:* `{ label: 'Title', labelId: '', headerAttrs: { labelId: 'group-attrs-label-id' } }` → `Block.getHeaderLabelId()` возвращает `'group-attrs-label-id'`, а `HeaderInclude.toBinds()` возвращает `''` → висячий `aria-labelledby`.
2. **`P1` (deferred → `shared_fixes_needed`) — `Block.ts:L188-L198` + `HeaderInclude.ts:L158-L174`:** `label: ''` перезаписывает `headerAttrs.label`.
   - *Воспроизведение:* `{ label: '', headerAttrs: { label: 'Fallback' } }` → `Block.hasHeaderLabel()` возвращает `true`, но `getObjectNoUndefined({ label: '' })` оставляет `''` и перезаписывает `superBinds.label` в `mergeProps` → метка не рендерится, `aria-labelledby` висячий.
3. **`P1` (deferred → `shared_fixes_needed`) — `DescriptionInclude.ts:L39`:** проверка `'description' in slots` вместо `Boolean(slots?.description)`.
   - *Воспроизведение:* `slots = { description: undefined }` → `DescriptionInclude.is` возвращает `true`, `Block.aria` добавляет `aria-describedby`, но `DescriptionInclude.render()` возвращает `[]` → висячий `aria-describedby`.
4. **`P2` (deferred → `shared_fixes_needed`) — `setAreaValue.ts:L11-L13`:** вызов `provide(AREA_PROP_NAME, value)` без проверки `getCurrentInstance()`.
   - *Воспроизведение:* `new Group(...)` внутри чистого `effectScope()` (вне `setup()`) → `[Vue warn]: provide() can only be used inside setup().`.
5. **`P2` (deferred → `shared_fixes_needed`) — `Block.ts:L119-L143` (ARIA 1.2):** `aria-labelledby` на `<div>` с неявной ролью `generic` (без `role="group"` / `role="region"`) нарушает `aria-prohibited-attr` в WCAG/ARIA 1.2; решение о роли по умолчанию требует согласования на уровне `Block`/`Group`.
