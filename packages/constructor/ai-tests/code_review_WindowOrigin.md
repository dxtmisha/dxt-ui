# Код-ревью: `WindowOrigin.ts`

- **Файл:** `packages/constructor/src/constructors/Window/WindowOrigin.ts`
- **Пакет:** `@dxtmisha/constructor`
- **Дата:** 2026-12-22
- **Статус:** **PASS (`A — 97/100`)**

---

## 1. Резюме и оценка качества

**Оценка:** **A — 97 / 100**

| Категория | Оценка | Комментарий |
| --- | --- | --- |
| Architecture & Modularity | A | Компактный класс расчёта `transform-origin` |
| Dependencies & Usages | A | Чистые зависимости (`isDomRuntime`, `__WINDOW_TYPE_BODY_NAME`) |
| Modernity vs Legacy | A | Чистый TypeScript |
| Component / Class / Hook Design | A | Безопасные null-проверки и `reset()` |
| Security | A | Безопасно |
| Accessibility & ARIA | N/A | Анимационный расчёт |
| SSR & Isomorphism | A | `getComputedStyle` защищён `isDomRuntime()` |
| Memory Safety | A | Нет подписок и DOM-ссылок |
| Bugs & Edge Cases | A | Замечаний уровня P0–P2 нет |
| Unit Tests | A | `WindowOrigin.test.ts` — `5/5` passed |
| Project Rules | A | Полное соответствие |

---

## 2. Применённые исправления (`P2` и неповеденческие `P1`)

Автоматические исправления не потребовались (код изначально чист).

---

## 3. Детальные находки и баги (`P0`–`P3`)

### [P3] `WindowOrigin.ts:74-76` — дублирование проверки `--MENU--` через `getComputedStyle`
- Аналогичная логика присутствует в `WindowOpen.ts:412-422` и `WindowVerification.ts:279-289`, без fallback на `props.adaptive === 'menu'`.
