# Код-ревью: `WindowHook.ts`

- **Файл:** `packages/constructor/src/constructors/Window/WindowHook.ts`
- **Пакет:** `@dxtmisha/constructor`
- **Дата:** 2026-12-22
- **Статус:** **PASS (`A — 97/100`)**

---

## 1. Резюме и оценка качества

**Оценка:** **A — 97 / 100**

| Категория | Оценка | Комментарий |
| --- | --- | --- |
| Architecture & Modularity | A | Чистая обёртка над `executePromise` для 5 жизненных хуков |
| Dependencies & Usages | A | Минимальные зависимости |
| Modernity vs Legacy | A | `async/await`, `Readonly<WindowProps>` |
| Component / Class / Hook Design | A | Единообразные методы `before`/`after` |
| Security | A | Безопасно |
| Accessibility & ARIA | N/A | Управление хуками |
| SSR & Isomorphism | A | Нет обращений к DOM |
| Memory Safety | A | Нет ресурсов |
| Bugs & Edge Cases | A | Мелкая несогласованность дефолтного возврата `opening`/`closing` с `WindowInclude` |
| Unit Tests | A | `WindowHook.test.ts` — `9/9` passed |
| Project Rules | A | Полное соответствие |

---

## 2. Применённые исправления (`P2` и неповеденческие `P1`)

Автоматические исправления не потребовались (код изначально чист).

---

## 3. Детальные находки и баги (`P0`–`P3`)

### [P3] `WindowHook.ts:105, 119` — дефолтный возврат `false` против `true` в `WindowInclude.ts:107, 116`
- В `WindowOpen.ts:516, 545` возвращаемое значение `opening()` / `closing()` игнорируется, но дефолты расходятся между двумя классами (`false` vs `true`).

## Повторный регресс 2026-12-23

Исправлено: `opening()` и `closing()` по умолчанию возвращают `true`.
