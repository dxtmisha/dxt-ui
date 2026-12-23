# Код-ревью: `WindowInclude.ts`

- **Файл:** `packages/constructor/src/constructors/Window/WindowInclude.ts`
- **Пакет:** `@dxtmisha/constructor`
- **Дата:** 2026-12-22
- **Статус:** **PASS (`B — 88/100`)**

---

## 1. Резюме и оценка качества

**Оценка:** **B — 88 / 100**

| Категория | Оценка | Комментарий |
| --- | --- | --- |
| Architecture & Modularity | A | Корректно наследует `ComponentIncludeAbstract`, сохраняет типы параметров |
| Dependencies & Usages | A | Используется в `ListMenu`, `Menu`, `ModalAbstract` |
| Modernity vs Legacy | A | Использует Vue `mergeProps` для композиции `onWindow` |
| Component / Class / Hook Design | B | Несогласованное слияние `preparation`/`opening`/`closing` между `extra` и `windowAttrs` |
| Security | A | Безопасно |
| Accessibility & ARIA | A | Корректный приоритет `windowAttrs` → `extra` → default для `ariaLabelledby`/`ariaDescribedby` |
| SSR & Isomorphism | A | Чистое формирование привязок |
| Memory Safety | A | Нет подписок и таймеров |
| Bugs & Edge Cases | B | Оператор `??` для sync vs async `extra.preparation` ведёт себя по-разному |
| Unit Tests | A | `WindowInclude.test.ts` — `6/6` passed |
| Project Rules | A | `eslint` и `vue-tsc` без ошибок |

---

## 2. Применённые исправления (`P2` и неповеденческие `P1`)

Автоматические исправления не потребовались (изменение композиции хуков `extra` + `windowAttrs` может изменить поведение потребителей `Menu`/`Modal`).

---

## 3. Детальные находки и баги (`P0`–`P3`)

### [P2] `WindowInclude.ts:97-116` — несогласованное слияние `preparation`, `opening`, `closing` через `??`
- В `getPreparation`: если `extra.preparation` — синхронная `void`-функция, возвращается `undefined`, и оператор `??` дополнительно вызывает `windowAttrs.preparation()`. Если `extra.preparation` — `async`-функция, возвращается `Promise<void>` (не `null`/`undefined`), и `windowAttrs.preparation()` **не вызывается вообще**. Аналогичная семантика перезаписи (вместо композиции) в `getOpening`/`getClosing`, тогда как `beforeOpening`/`beforeClosing` пробрасываются через `super.toBinds()`.

### [P3] `WindowInclude.ts:107, 116` — дефолтный возврат `true` отличается от `WindowHook.ts:105, 119` (`false`)
- На текущих вызовах `WindowOpen.ts:516, 545` не влияет (результат не читается), но расходится в контрактах.

## Повторный регресс 2026-12-23

Исправлено: хук из `extra` заменяет хук из `windowAttrs`.
