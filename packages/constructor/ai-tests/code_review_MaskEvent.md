# Код-ревью: `MaskEvent` (`packages/constructor/src/constructors/Mask/MaskEvent.ts`)

## 1. Executive Summary & Quality Score

- **Оценка:** **95 / 100 (A) → 100 / 100 (A)** (регрессионное ревью после исправления 2 `P3`-замечаний)
- **Гейт:** **Fast Track** (`0` `P0`, `0` `P1`)

| Категория | Оценка | Комментарий |
| --- | --- | --- |
| Architecture & Modularity | A | Единая точка обработки всех DOM-событий маски с защитой `isBlocked` (`disabled`/`readOnly`) |
| Dependencies & Usages | A | Все 9 помощников передаются ленивыми геттерами; ошибки буфера обмена уходят в `ErrorCenter.on` |
| Modernity vs Legacy | A | `/* #__PURE__ */ new Set(...)`, поддержка `isComposing` (IME), автозаполнения и `Unidentified` (Android) |
| Component / Class / Hook Design | A | Чёткое разделение `public readonly on*` и отсортированных `protected` хелперов (`is*`, `get*`, remaining) |
| Security | A | Повторная проверка `isBlocked(event)` внутри асинхронного `.then(...)` у `onPaste` |
| Accessibility & ARIA | A | Корректная работа `Backspace`, `Delete`, стрелок, выделения, IME и `Ctrl+X`/`Cmd+X` |
| SSR & Isomorphism | A | Обработчики исполняются только в браузере при DOM-событиях |
| Memory Safety | A | `isPaste` и `skipChange` сбрасываются на всех ветках выхода |
| Bugs & Edge Cases | A | Подавление фиктивного `input` в `onBeforeinput` для no-op `Delete`/`Backspace` (перед префиксом, в позиции `first`, в конце строки) при сохранении `eventStopPropagation(event)` |
| Unit Tests | A | `MaskEvent.test.ts` расширен тестами no-op `Delete`/`Backspace`, отрицательного `Delete` и асинхронной блокировки `onPaste` (`68/68` файлов, `728/728` тестов зелёные) |
| Project Rules | A | Двуязычный JSDoc, строгие типы, без сокращений и алиасов |

## 2. Applied Immediate Fixes (`P2` & Non-Behavioral `P1`)

### Fix 1 — `MaskEvent.ts:48, 129, 156-196, 240-260, 270, 381` (`P2`, Bugs & Edge Cases)
- **Причина:** При no-op нажатиях `Delete` перед нечисловым префиксом, `Backspace` в позиции `first` (без изменения `control.basic`) и `Delete` в конце строки `onBeforeinput` всё равно вызывал `makeChange(event)` и эмитил `input`.
- **Изменение:** Добавлен флаг `skipChange`: на no-op ветках `Backspace`/`Delete` вызывается `eventStopPropagation(event)` (префикс защищён от нативного удаления), но `makeChange(event)` пропускается. Если `pop()` изменил `control.basic` (например, снятие `-` на отрицательной маске), `input` эмитится штатно.

### Fix 2 — `MaskEvent.ts:340-347` (`P2`, Async & Edge Cases)
- **Причина:** В `.then(...)` у `onPaste` не перепроверялось состояние `disabled`/`readOnly`, если оно изменилось до резолва clipboard promise.
- **Изменение:** `this.isPaste = false` перенесён в начало `.then(...)`, сразу за ним добавлен `if (this.isBlocked(event)) { return }`.
- **Верификация:** `MaskEvent.test.ts` (`68/68` файлов, `728/728` тестов) и `eslint` пройдены с `0` ошибок.

## 3. Detailed Findings & Bugs (`P0`–`P3`)

Замечаний нет.
