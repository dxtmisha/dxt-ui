# Код-ревью: `WindowStyles.ts`

- **Файл:** `packages/constructor/src/constructors/Window/WindowStyles.ts`
- **Пакет:** `@dxtmisha/constructor`
- **Дата:** 2026-12-22
- **Статус:** **PASS (`A — 98/100`)**

---

## 1. Резюме и оценка качества

**Оценка:** **A — 98 / 100**

| Категория | Оценка | Комментарий |
| --- | --- | --- |
| Architecture & Modularity | A | Чистое управление CSS-переменными и `data-window-menu` |
| Dependencies & Usages | A | Ленивые геттеры, `DesignLifecycleAbstract` |
| Modernity vs Legacy | A | `style.setProperty`, `dataset` |
| Component / Class / Hook Design | A | Синхронизация `data-window-menu` на `main` и `teleport` |
| Security | A | Безопасно |
| Accessibility & ARIA | N/A | Стили и data-атрибуты |
| SSR & Isomorphism | A | `watch` строго внутри `onMounted` |
| Memory Safety | A | `stopWatch()` управляется `DesignLifecycleAbstract` |
| Bugs & Edge Cases | A | `origin-x`/`origin-y` соответствуют `properties.json:208` |
| Unit Tests | A | `WindowStyles.test.ts` — `3/3` passed |
| Project Rules | A | Полное соответствие |

---

## 2. Применённые исправления (`P2` и неповеденческие `P1`)

Автоматические исправления не потребовались (код изначально чист).

---

## 3. Детальные находки и баги (`P0`–`P3`)

### [P3] `WindowStyles.ts:78-79` — `data-window-menu="modal"` не выставляется при начальном `isMenu === false`
- Безопасно, так как CSS проверяет `:not([data-window-menu="menu"])`.

## Повторный регресс 2026-12-23

Исправлено: `data-window-menu="modal"` выставляется с первого открытия.
