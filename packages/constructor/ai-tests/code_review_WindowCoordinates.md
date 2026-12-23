# Код-ревью: `WindowCoordinates.ts`

- **Файл:** `packages/constructor/src/constructors/Window/WindowCoordinates.ts`
- **Пакет:** `@dxtmisha/constructor`
- **Дата:** 2026-12-22
- **Статус:** **PASS (`A — 92/100`, P1 исправлен)**

---

## 1. Резюме и оценка качества

**Оценка:** `78 → 92` (**A**) *(исправлен отрицательный `max` в `initLocation()`)*

| Категория | Оценка | Комментарий |
| --- | --- | --- |
| Architecture & Modularity | B | Неиспользуемый параметр конструктора `classes` |
| Dependencies & Usages | A | Чистая работа с `WindowElement` и `isDomRuntime` |
| Modernity vs Legacy | A | Корректный TypeScript |
| Component / Class / Hook Design | A | `max` ограничен снизу `0`, заголовок высокого `modalDynamic` не уходит выше экрана |
| Security | A | Безопасно |
| Accessibility & ARIA | N/A | Геометрический класс |
| SSR & Isomorphism | A | Все вызовы `window` / `getComputedStyle` защищены `isDomRuntime()` |
| Memory Safety | A | Нет слушателей/таймеров |
| Bugs & Edge Cases | A | `P1` исправлен; остаются `P2` (скачок на `padding` у верха и проверка `body.offsetHeight`) |
| Unit Tests | A | `WindowCoordinates.test.ts` — `9/9` passed *(добавлен тест высокого `modalDynamic`)* |
| Project Rules | A | `eslint` и `vue-tsc` без ошибок |

---

## 2. Применённые исправления (`P2` и неповеденческие `P1`)

- **`WindowCoordinates.ts:284`** | `P1` | Bugs & Edge Cases
  - **Обоснование:** При высоте тела окна `modalDynamic` больше доступной высоты экрана `max` становился отрицательным, уводя заголовок и кнопку закрытия выше верхней границы экрана.
  - **Diff:**
```diff
-    const max = this.innerHeight - (this.padding * 2) - height
+    const max = Math.max(0, this.innerHeight - (this.padding * 2) - height)
```
  - **Результат тестов:** `WindowCoordinates.test.ts` — `9/9` passed.

---

## 3. Детальные находки и баги (`P0`–`P3`)

### [Resolved P1] `WindowCoordinates.ts:284-295` — исправлено (см. раздел 2)

### [P2] `WindowCoordinates.ts:287-291` — скачок на `padding` px у верхней границы в `initLocation`
- Поскольку `top: var(--d1-window-sys-location)` задаётся внутри контейнера с собственным `padding`, условие `position < this.padding` (вместо `position < 0`) резко прыгает с `16px` (`padding`) на `0px`. В `WindowCoordinates.test.ts:116` комментарий явно фиксирует `13 >= 12`.

### [P2] `WindowCoordinates.ts:198-207` — `update()` не проверяет изменение `body.offsetHeight`
- Если содержимое `modalDynamic` меняет высоту динамически, а `main.offsetHeight` остаётся `100%` вьюпорта, `location` не пересчитывается.

### [P3] `WindowCoordinates.ts:46` — неиспользуемый параметр конструктора `classes`
- `protected readonly classes: () => WindowClassesData` не используется ни в одном методе (удаление изменит сигнатуру конструктора).

## Повторный регресс 2026-12-23

Исправлено: положение пересчитывается при изменении высоты тела (`modalDynamic`: `28px` → `0px` → `28px`).
