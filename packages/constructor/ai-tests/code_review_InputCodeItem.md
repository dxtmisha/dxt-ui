# Код-ревью сущности: `InputCodeItem` (`packages/constructor/src/constructors/InputCodeItem`)

## 1. Executive Summary & Quality Score

- **Оценка сущности:** **99 → 100 / 100 (A)** (автоматическая сортировка методов в `InputCodeItemValue.ts` и `InputCodeItemDesign.tsx`)
- **Гейт:** **Fast Track** (`0` `P0`, `0` `P1`, `2` `P2` исправлены)

| Файл | Оценка | Примечание |
| --- | --- | --- |
| [InputCodeItemGo.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/InputCodeItem/InputCodeItemGo.ts) | 100 / 100 (A) | Навигация фокуса и управляемый таймер выделения |
| [InputCodeItemTabIndex.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/InputCodeItem/InputCodeItemTabIndex.ts) | 100 / 100 (A) | Реактивный `tabindex` с `watch` в `onMounted` |
| [InputCodeItemValue.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/InputCodeItem/InputCodeItemValue.ts) | 98 → 100 / 100 (A) | `is()` перенесён перед `get()` / `set()` |
| [InputCodeItemEvent.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/InputCodeItem/InputCodeItemEvent.ts) | 100 / 100 (A) | Клавиатура, буфер обмена, IME |
| [InputCodeItem.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/InputCodeItem/InputCodeItem.ts) | 100 / 100 (A) | 6 ленивых зависимостей, `aria`, `expose.toFocus` |
| [InputCodeItemDesign.tsx](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/InputCodeItem/InputCodeItemDesign.tsx) | 98 → 100 / 100 (A) | Публичные `render*` перед `protected`, сортировка по алфавиту |
| [InputCodeItemInclude.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/InputCodeItem/InputCodeItemInclude.ts) | 100 / 100 (A) | Интеграционный список ячеек для `InputCode` |

| Категория сущности | Оценка | Комментарий |
| --- | --- | --- |
| Architecture & Modularity | A | Полная декомпозиция на 7 модулей; `InputCode` подключает его через `InputCodeItemInclude` |
| Dependencies & Usages | A | Чистые границы; `index.ts`, `props.ts`, `types.ts`, `basicTypes.ts`, `properties.json` согласованы с `D1InputCodeItem.vue` |
| Modernity vs Legacy | A | `DesignLogicAbstract`, `DesignLifecycleDelayAbstract`, единый `toFocus(): void`, IME-защита |
| Component / Class / Hook Design | A | Системные метки `// :classes [!]` / `// :type [!]` / `// :style [!]` не нарушены |
| Security | A | Вставка из буфера через `getClipboardData` + `ErrorCenter`, без `v-html`/XSS/ReDoS |
| Accessibility & ARIA | A | Локализованные `aria-label` с 1-based индексом, `aria-invalid`, `aria-disabled`, roving `tabindex` |
| SSR & Isomorphism | A | Проверено `InputCodeItem.ssr.test.ts` (`2/2`) |
| Memory Safety | A | Очистка таймеров, `watch` и массива `items` при размонтировании |
| Bugs & Edge Cases | A | Покрыты `0`, строковый `index`, `undefined`, `/g`/`/y` regex, IME, `move: false` |
| Unit Tests | A | `InputCodeItem` (`9/9` файлов) + `InputCode` (`4/4` файла) — **`13/13`, `87/87` тестов зелёные** |
| Project Rules | A | `eslint` (`0` ошибок), `vue-tsc -b packages/constructor packages/d1` (`0` ошибок) |

## 2. Applied Immediate Fixes (`P2` & Non-Behavioral `P1`)

1. [InputCodeItemValue.ts:25-65](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/InputCodeItem/InputCodeItemValue.ts#L25-L65) — `is()` перенесён перед `get()` и `set()`.
2. [InputCodeItemDesign.tsx:78-165](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/InputCodeItem/InputCodeItemDesign.tsx#L78-L165) — публичные `renderInput`/`renderSub` вынесены перед `protected`, защищённые отсортированы по алфавиту.

## 3. Detailed Findings & Bugs (`P0`–`P3`)

- **Заметки по вспомогательным файлам (`P3`):**
  1. [InputCodeItem/style.scss](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/InputCodeItem/style.scss) — **исправлено**: добавлен `color: inherit;` в `&__input` (фикс `FAIL-001` в Dark Mode) и удалён мёртвый `&:after { content: "@"; }`; `caret-color: rgba(var(--sys-color), ...)` оставлен, так как `ui.color(var(--sys-color), ...)` создаёт цикл `--sys-color: var(--sys-color)`.
  2. [D1InputCodeItem/styleToken.scss:143-151](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/InputCodeItem/styleToken.scss#L143-L151) — сгенерированный селектор `& .d1-inputCodeItem__body__input` внутри `// :style [!]` не совпадает с DOM (`.d1-inputCodeItem__input`); вручную не редактировать (наследуется через `"link|size": "{?field.size}"` в `D1InputCodeItem/properties.json`).
  3. **Крайний случай (`hide` + `disabled` на пустой ячейке, `P3`) — RESOLVED (2026-12-22):** в [InputCodeItem.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/InputCodeItem/InputCodeItem.ts) при `hide: true` сохраняется пробельный `placeholder=" "` (при `disabled: true` или пустом `placeholder`), `.d1-inputCodeItem__sub` скрыт (`display: none`) на пустой ячейке и виден на заполненной (подтверждено юнит-тестами и `/component-input-code-item?cb=4`).
  4. **Крайний случай (быстрый ввод в заполненную ячейку без выделения, `P3`) — RESOLVED (2026-12-22):** в [InputCodeItemEvent.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/InputCodeItem/InputCodeItemEvent.ts) при `event.inputType === 'insertText' && event.data` передаётся `event.data`, а после `value.set(text)` выполняется синхронизация `input.value = value.get()` (подтверждено юнит-тестами, `/component-input-code-item?cb=4` и `/component-input-code?cb=5`).
