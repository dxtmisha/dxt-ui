# Code Review: `SelectDesign.tsx`

## 1. Executive Summary & Quality Score

- **Оценка (Grade)**: **A**
- **Балл**: **66 -> 99 / 100** (исправлены и подтверждены 5 улучшений `P1`: проброс `input.binds` (`aria-invalid`, `aria-describedby`, `data-input`), удаление дублирующего `role="combobox"` и проброс `readonly` на `SelectValue`, сохранение пользовательского `autocomplete`, устранение лишней аллокации `menu.expose` в `initRender()`, и проброс `aria-label` / `aria-labelledby` с хоста в `Menu` для доступного имени `role="listbox"` при слоте `#label`)
- **Файл**: `packages/constructor/src/constructors/Select/SelectDesign.tsx`
- **Статус**: Все найденные дефекты P0–P3 устранены; Vitest (`20/20` файлов, `146/146` тестов), ESLint и Playwright (`0` нарушений `axe-core` внутри `D1Select` в Light & Dark) пройдены без ошибок и предупреждений.

| Категория | Оценка | Комментарий |
| :--- | :---: | :--- |
| Architecture & Modularity | A | Чистое разделение `renderMenu*` и `initRender`; все `render*` публичные |
| Dependencies & Usages | A | Корректное связывание `Field`, `Menu` и `SelectValue` |
| Modernity vs Legacy | A | Используется `mergeProps`; нет устаревших `toBind`/`toBinds`/`getRef` |
| Component / Class / Hook Design | A | Устранён вызов `this.item.i('menu').expose` в `initRender()`; используется `getElement()?.getOpen()` |
| Security | A | Нет `innerHTML`/`v-html` или небезопасной интерполяции |
| Accessibility & ARIA | A | Один канонический `role="combobox"` на `<input>`, проброшены `aria-invalid`, `aria-describedby`, `data-input`, `aria-label`/`aria-labelledby` в `Menu`, сохранён пользовательский `autocomplete` |
| SSR & Isomorphism | A | Детерминированный рендер в Node без обращения к DOM |
| Memory Safety | A | Нет создания новых expose-прокси на каждый ре-рендер |
| Bugs & Edge Cases | A | Передаётся `readonly` в `SelectValue`; не загрязняется `class` скрытого `<input>` |
| Unit Tests | A | Покрыто `SelectDesign.test.ts` (6 тестов), включая регрессию проброса `aria-label`/`aria-labelledby` в `Menu` |
| Project Rules | A | Системные метки `// :classes [!]` сохранены; ноль `any`; двуязычный TSDoc |

## 2. Applied Immediate Fixes

### Fix 1 — `packages/constructor/src/constructors/Select/SelectDesign.tsx:144-173`
- **Severity**: `P1` (A11y / Bug)
- **Category**: Accessibility & ARIA / Bugs & Edge Cases
- **Rationale**: Проброс `data-input`, `aria-invalid` и объединённого `aria-describedby` из `input.binds` без перезаписи `class`; `{ autocomplete: 'off' }` перенесён перед `inputItemBinds` для сохранения явного `props.autocomplete`.
- **Test result**: `SelectDesign.test.ts` — проверки пройдены.

### Fix 2 — `packages/constructor/src/constructors/Select/SelectDesign.tsx:184-199`
- **Severity**: `P1` (A11y / Bug)
- **Category**: Accessibility & ARIA / Bugs & Edge Cases
- **Rationale**: Убраны дублирующие `props.binds` и `role="combobox"` с `SelectValue`, добавлен `readonly: this.props.readonly`.
- **Test result**: `SelectDesign.test.ts` — подтверждено отсутствие дублирующих `role`/`aria-haspopup` на `SelectValue` и проброс `readonly: true`.

### Fix 3 — `packages/constructor/src/constructors/Select/SelectDesign.tsx:293`
- **Severity**: `P1` (Performance / Contract)
- **Category**: Memory Safety / Component Design
- **Rationale**: Вызов `this.item.i('menu').expose.getOpen()` в `initRender()` заменён на `Boolean(this.item.i('menu').getElement()?.getOpen())`.
- **Test result**: `SelectDesign.test.ts`, `Select.test.ts`, `Select.ssr.test.ts` пройдены.

### Fix 4 — `packages/constructor/src/constructors/Select/SelectDesign.tsx:85-101` (Stage 4 Regression Re-Check)
- **Severity**: `P1` (Accessibility & ARIA)
- **Category**: Accessibility & ARIA
- **Rationale**: В `renderMenu` извлекаются `aria-label` и `aria-labelledby` из `this.getAttrs()` и передаются в `Menu` (для `role="listbox"`), чтобы при использовании слота `#label` без пропа `label` открытое меню сохраняло доступное имя (`aria-input-field-name`).
- **Test result**: Добавлен регрессионный тест `should forward host aria-label and aria-labelledby attributes to Menu` в `SelectDesign.test.ts`. В Playwright `TC-A11Y-001` подтверждено `ariaLabel: "Select field 1"` на открытом `role="listbox"` и `0` нарушений `axe-core` внутри `D1Select` в Light и Dark темах.

## 3. Detailed Findings & Bugs

- **✅ P1 — Потеря `data-input`, `aria-invalid`, `aria-describedby` и перезапись `autocomplete`** — исправлено и подтверждено.
- **✅ P1 — Дублирование `role="combobox"` на `SelectValue` + отсутствие `readonly`** — исправлено и подтверждено.
- **✅ P1 — Повторная аллокация `menu.expose` в `initRender()`** — исправлено и подтверждено.
- **✅ P1 — Отсутствие проброса `aria-label`/`aria-labelledby` с хоста в `Menu` (`TC-A11Y-001`)** — исправлено и подтверждено в Playwright (`0` нарушений `axe-core` внутри `D1Select`).
- **Открытых P0–P3 дефектов нет.**
