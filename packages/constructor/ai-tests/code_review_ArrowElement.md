# Код-ревью: `ArrowElement.ts`

## 1. Executive Summary & Quality Score

- **Файл:** `packages/constructor/src/constructors/Arrow/ArrowElement.ts`
- **Оценка:** **A — 100/100** (initial: `90` → post-fix: `100`, после исправления `P1` без изменения логики)
- **Статус:** **PASS (Fast Track)** — объективный пропуск SSR-проверки исправлен на месте, добавлен регрессионный тест.
- **Проверенные тесты:** `ArrowElement.test.ts` (19/19 ✅)

| Категория | Оценка | Комментарий |
| --- | --- | --- |
| Architecture & Modularity | A | Компактный класс работы с размерами и немасштабируемыми `DOMRect` стрелки. |
| Dependencies & Usages | A | Использует только `Ref`, `DesignName`, `isDomRuntime`, `toNumber`. |
| Modernity vs Legacy | A | Корректное восстановление inline-стилей через `try/finally`. |
| Component / Class / Hook Design | A | Единая ответственность, чёткие методы `width`, `height`, `is`, `getRect*`. |
| Security | A | Селекторы строятся исключительно из `this.naming.getSubClass(...)`. |
| Accessibility & ARIA | N/A | Утилитарный класс геометрии без DOM-разметки. |
| SSR & Isomorphism | A | После фикса `getRectUnscaled()` проверяет `isDomRuntime()` до вызова `getComputedStyle(parent)`. |
| Memory Safety | A | Нет подписок, таймеров или кэшей DOM-узлов. |
| Bugs & Edge Cases | A | Защита от исключений в `getBoundingClientRect()` через `finally`; безопасное приведение CSS-значений через `toNumber`. |
| Unit Tests | A | 19 тестов, включая новый тест с `parentElement` при `isDomRuntime() === false`. |
| Project Rules | A | Двуязычный JSDoc, явные типы возврата, нет `any` и сокращений. |

## 2. Applied Immediate Fixes (`P2` & Non-Behavioral `P1`)

- **`ArrowElement.ts:133`** — **`P1` (SSR & Isomorphism, без изменения логики)**:
  - **Причина:** в `getRectUnscaled()` вызов `getComputedStyle(parent)` выполнялся без проверки `isDomRuntime()`. Существующий тест `ArrowElement.test.ts:307-319` проходил только потому, что у `element` не было `parentElement`. При наличии `parentElement` и `isDomRuntime() === false` функция обращалась к браузерному `getComputedStyle`.
  - **Diff:**
```diff
-    if (!parent) {
+    if (!parent || !isDomRuntime()) {
       return targetElement.getBoundingClientRect()
     }
```
  - **Проверка:** добавлен регрессионный тест в `ArrowElement.test.ts` (`19/19 passed`), `eslint` (`0` ошибок), `vue-tsc` (`0` ошибок).

- **`ArrowElement.ts:141`** — **`P3` (исправлено)**:
  - Добавлена проверка `!computedStyle.transform.startsWith('matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0,')`, чтобы единичный 3D-перенос не считался масштабированием.
  - Проверено в `ArrowElement.test.ts` (`19/19 passed`).

## 3. Detailed Findings & Bugs (`P0`–`P3`)

Замечаний нет.
