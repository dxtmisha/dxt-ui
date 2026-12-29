# Код-ревью: `ChatComposerKeyboard.ts`

## 1. Краткое резюме и оценка качества

**Итоговая оценка:** `95 -> 100 / 100` (**Grade: A**)

`ChatComposerKeyboard` обрабатывает отправку по `Enter` (сохраняя `Shift+Enter` и уважая IME `event.isComposing` для вьетнамского Telex/VNI и CJK) и удаление последней цитаты по `Backspace` в позиции каретки `0`. В ходе ревью усилены проверки для `Backspace` (`P2`).

| Категория | Оценка | Комментарий |
| --- | --- | --- |
| Architecture & Modularity | 10/10 | Выделенный контроллер горячих клавиш, DI через геттер `() => ChatComposerValue` |
| Dependencies & Usages | 10/10 | Только `import type` |
| Modernity vs Legacy | 10/10 | Чистый TS, строгая типизация |
| Component / Class / Hook Design | 10/10 | Плоские guard clauses без дублирования |
| Security | N/A | Обработчик клавиатуры |
| Accessibility & ARIA | 10/10 | Учитывает IME `event.isComposing` и модификаторы клавиш |
| SSR & Isomorphism | 10/10 | Не обращается к глобальному `window`/`document` |
| Memory Safety | 10/10 | Нет глобальных подписок |
| Bugs & Edge Cases | 10/10 | Защита от автоповтора (`event.repeat`), модификаторов и `null` у `selectionStart` |
| Unit Tests | 10/10 | Покрыты `Enter`, `Shift+Enter` и `Backspace` в `ChatComposer.test.ts` |
| Project Rules | 10/10 | Без сокращений, двуязычный TSDoc |

---

## 2. Применённые немедленные исправления (P2 и неповеденческие P1)

- **`src/constructors/ChatComposer/ChatComposerKeyboard.ts:56-77`** | **Severity:** `P2` | **Category:** `Bugs & Edge Cases`
  - **Обоснование:** Прежний fallback `target?.selectionStart ?? 0` мог сработать на элементе без `selectionStart`, а отсутствие `!event.repeat` и проверки модификаторов (`Alt`/`Ctrl`/`Meta`) позволяло удалить несколько цитат одним удержанием `Backspace` или комбинацией `Cmd+Backspace`.
  - **Diff:** Добавлены `!event.repeat`, `!event.altKey`, `!event.ctrlKey`, `!event.metaKey` и строгое сравнение `target?.selectionStart === 0 && target?.selectionEnd === 0`.

---

## 3. Подробные находки и дефекты (P0–P3)

Нерешённых дефектов `P0`–`P3` после автоисправления не выявлено.
