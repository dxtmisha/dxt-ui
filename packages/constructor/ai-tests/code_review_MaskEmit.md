# Код-ревью: `MaskEmit` (`packages/constructor/src/constructors/Mask/MaskEmit.ts`)

## 1. Executive Summary & Quality Score

- **Оценка:** **95 / 100 (A) → 100 / 100 (A)** (регрессионное ревью после исправления `P3` и сортировки методов)
- **Гейт:** **Fast Track** (`0` `P0`, `0` `P1`)

| Категория | Оценка | Комментарий |
| --- | --- | --- |
| Architecture & Modularity | A | Централизованная отправка событий с отложенным `input`/`change` и флагом `incomplete` |
| Dependencies & Usages | A | Чистая зависимость `() => MaskValidation` и опциональный `ConstrEmit<MaskEmits>` |
| Modernity vs Legacy | A | Строгие типы `MaskEmits`, без `any` |
| Component / Class / Hook Design | A | Строгий порядок методов: `isValue`, `set`, `setEvent`, `setType`, `reset`, `resetEvent`, `resetIncomplete`, `resetType`, `consumeIncomplete`, `go` |
| Security | A | Нет небезопасных операций |
| Accessibility & ARIA | N/A | Диспетчер событий |
| SSR & Isomorphism | A | Нет DOM-глобалов и глобального состояния |
| Memory Safety | A | Хранит только последнее событие; `go('reset')` сбрасывает и `incomplete`, и `deferredType`/`deferredEvent` |
| Bugs & Edge Cases | A | Императивный `reset` полностью очищает отложенный `input`/`change` |
| Unit Tests | A | `MaskEmit.test.ts` расширен регрессионной проверкой очистки `deferredType`/`deferredEvent` при `reset` (`68/68` файлов, `728/728` тестов зелёные) |
| Project Rules | A | Двуязычный JSDoc, строгие типы, без сокращений и алиасов |

## 2. Applied Immediate Fixes (`P2` & Non-Behavioral `P1`)

### Fix 1 — `MaskEmit.ts:206-210` (`P2`, Bugs & Edge Cases / Memory Safety)
- **Причина:** Ветка `else if (type === 'reset')` сбрасывала `this.incomplete = false`, но оставляла `this.deferredType`/`this.deferredEvent`.
- **Изменение:** Добавлен сброс `this.deferredType = undefined` и `this.deferredEvent = undefined`.

### Fix 2 — `MaskEmit.ts:39-156` (`P2`, Component / Class / Hook Design)
- **Причина:** `set()` стоял перед `isValue()`, а `resetType()` — перед `resetIncomplete()` (нарушение порядка `is* → set* → reset* → remaining`).
- **Изменение:** Методы автоматически отсортированы по правилам проекта (`isValue`, `set`, `setEvent`, `setType`, `reset`, `resetEvent`, `resetIncomplete`, `resetType`, `consumeIncomplete`, `go`).
- **Верификация:** `MaskEmit.test.ts` (`68/68` файлов, `728/728` тестов) и `eslint` пройдены с `0` ошибок.

## 3. Detailed Findings & Bugs (`P0`–`P3`)

Замечаний нет.
