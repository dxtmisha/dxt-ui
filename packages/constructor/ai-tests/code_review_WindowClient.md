# Код-ревью: `WindowClient.ts`

- **Файл:** `packages/constructor/src/constructors/Window/WindowClient.ts`
- **Пакет:** `@dxtmisha/constructor`
- **Дата:** 2026-12-22
- **Статус:** **PASS (`A — 98/100`)**

---

## 1. Резюме и оценка качества

**Оценка:** **A — 98 / 100**

| Категория | Оценка | Комментарий |
| --- | --- | --- |
| Architecture & Modularity | A | Единственная ответственность — хранение точки клика |
| Dependencies & Usages | A | Только `import type { WindowElement }` |
| Modernity vs Legacy | A | Fluent API (`this`), документированная константа `WINDOW_NULL_VALUE` |
| Component / Class / Hook Design | A | Чистое разделение `is()`, `isZero()`, `update()`, `reset()` |
| Security | A | Безопасно |
| Accessibility & ARIA | N/A | Геометрический класс |
| SSR & Isomorphism | A | Нет обращений к `window`/`document` |
| Memory Safety | A | Нет подписок/таймеров |
| Bugs & Edge Cases | A | Крайне редкий кейс `-1` на мультимониторных конфигурациях |
| Unit Tests | A | `WindowClient.test.ts` — `7/7` passed |
| Project Rules | A | Полное соответствие |

---

## 2. Применённые исправления (`P2` и неповеденческие `P1`)

Автоматические исправления не потребовались (код изначально чист).

---

## 3. Детальные находки и баги (`P0`–`P3`)

### [P3] `WindowClient.ts:14` — маркерное значение `WINDOW_NULL_VALUE = -1`
- На конфигурациях с несколькими мониторами отрицательные `clientX`/`clientY` (включая `-1`) теоретически возможны; `null` вместо `-1` полностью исключил бы коллизию (в тестах `WindowClient.test.ts:13-14` явно ожидается `-1`, поэтому не изменялось).

## Повторный регресс 2026-12-23

Исправлено: заданность координат хранит флаг `assigned`.
