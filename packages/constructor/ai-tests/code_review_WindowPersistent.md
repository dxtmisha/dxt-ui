# Код-ревью: `WindowPersistent.ts`

- **Файл:** `packages/constructor/src/constructors/Window/WindowPersistent.ts`
- **Пакет:** `@dxtmisha/constructor`
- **Дата:** 2026-12-22
- **Статус:** **PASS (`A — 93/100`)**

---

## 1. Резюме и оценка качества

**Оценка:** **A — 93 / 100**

| Категория | Оценка | Комментарий |
| --- | --- | --- |
| Architecture & Modularity | A | Наследует `DesignLifecycleAbstract`, чисто управляет классом `persistent` |
| Dependencies & Usages | A | Ленивые геттеры |
| Modernity vs Legacy | A | Чистый TypeScript |
| Component / Class / Hook Design | A | Корректное удаление слушателя `animationend` в `removeEvent()` |
| Security | A | Безопасно |
| Accessibility & ARIA | B | В `style.scss:234-242` `prefers-reduced-motion` не отключает `animation-duration` для wobble-анимации |
| SSR & Isomorphism | A | DOM-слушатель только в `watch` внутри `onMounted` |
| Memory Safety | A | `stopWatch()` и `removeEvent()` в `onUnmounted()` |
| Bugs & Edge Cases | B | Если `animationend` не сработал, `item.value` остаётся `true` и повторный клик не перезапускает анимацию |
| Unit Tests | A | `WindowPersistent.test.ts` — `6/6` passed |
| Project Rules | A | `eslint` и `vue-tsc` без ошибок |

---

## 2. Применённые исправления (`P2` и неповеденческие `P1`)

Автоматические исправления не потребовались.

---

## 3. Детальные находки и баги (`P0`–`P3`)

### [P2] `WindowPersistent.ts:93-100` — повторная анимация блокируется, если `animationend` не сработал
- `on()` выставляет `this.item.value = true`. Если анимация отключена стилями или `animationend` не сгенерирован, `item.value` остаётся `true`, и `watch(this.item)` больше не срабатывает на повторные клики по скриму. Связано с `style.scss:234-242` (см. отчёт сущности `code_review_Window.md`).

## Повторный регресс 2026-12-23

Исправлено: запасной таймер `1000ms` без `animationend` (проверено в Chrome с `animation: none`).
